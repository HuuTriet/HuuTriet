// Loads GitHub data (real fetched JSON or deterministic sample fallback)
// and computes streaks, language shares, developer rank, weekly velocity & trophies.
import { readFile } from 'node:fs/promises';
import { random } from './core.mjs';

const ROOT = new URL('../../', import.meta.url);

function makeSampleData() {
  const rnd = random(42);
  const weeks = [];
  const day = new Date('2025-12-21T00:00:00Z');
  let total = 0;
  for (let w = 0; w < 53; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const burst = w >= 24 && w <= 25;
      const count = burst || rnd() > 0.5 ? 1 + Math.floor(rnd() * 10) : 0;
      total += count;
      week.push({
        date: day.toISOString().slice(0, 10),
        count,
        level: count ? Math.min(4, Math.ceil(count / 2.5)) : 0,
      });
      day.setUTCDate(day.getUTCDate() + 1);
    }
    weeks.push(week);
  }
  return {
    sample: true,
    fetchedAt: new Date().toISOString(),
    createdAt: '2024-03-05T08:36:19Z',
    stats: {
      commits: 425,
      lastYearCommits: 425,
      pullRequests: 57,
      issues: 5,
      stars: 1,
      forks: 0,
      repos: 23,
      publicRepos: 19,
      followers: 1,
      following: 2,
      allTimeContributions: total,
    },
    years: [
      { year: 2024, total: 90, commits: 82 },
      { year: 2025, total: 140, commits: 120 },
      { year: 2026, total, commits: 425 },
    ],
    languages: { TypeScript: 34, JavaScript: 41, HTML: 16, GDScript: 6, 'C#': 4, Python: 1 },
    repoLangCounts: { JavaScript: 8, TypeScript: 5, HTML: 3, 'C#': 2, GDScript: 1, Java: 1 },
    total,
    weeks,
  };
}

export async function loadGithubData() {
  try {
    const raw = await readFile(new URL('profile/data/github.json', ROOT), 'utf8');
    return { ...JSON.parse(raw), sample: false };
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    return makeSampleData();
  }
}

export function computeStreaks(weeks) {
  const days = weeks.flat();
  let longest = [];
  let run = [];
  let activeDays = 0;
  let busiestDay = { date: days[0]?.date ?? '', count: 0 };

  for (const d of days) {
    if (d.count > 0) {
      activeDays++;
      run.push(d);
      if (run.length > longest.length) longest = [...run];
      if (d.count > busiestDay.count) busiestDay = d;
    } else {
      run = [];
    }
  }

  // Today still at 0 does not break an active streak from yesterday
  const past = days.at(-1)?.count ? days : days.slice(0, -1);
  let idx = past.length;
  while (idx > 0 && past[idx - 1].count > 0) idx--;
  const current = past.slice(idx);

  const weeklyTotals = weeks.map((w) => ({
    date: w[0]?.date ?? '',
    total: w.reduce((s, d) => s + d.count, 0),
  }));
  const busiestWeek = weeklyTotals.reduce((best, w) => (w.total > best.total ? w : best), { date: '', total: 0 });

  return { longest, current, activeDays, busiestDay, weeklyTotals, busiestWeek };
}

export function computeLanguageShares(languages, maxTop = 5) {
  const sorted = Object.entries(languages ?? {})
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!sorted.length) return [];

  const top = sorted.slice(0, maxTop);
  const rest = sorted.slice(maxTop).reduce((s, [, v]) => s + v, 0);
  if (rest > 0) top.push(['Other', rest]);

  const total = top.reduce((s, [, v]) => s + v, 0);
  const shares = top.map(([name, value]) => {
    const exact = (value / total) * 100;
    return { name, value, exact, squares: Math.floor(exact) };
  });

  // Largest remainder method so squares ALWAYS sum to exactly 100
  let left = 100 - shares.reduce((s, x) => s + x.squares, 0);
  [...shares]
    .sort((a, b) => (b.exact % 1) - (a.exact % 1))
    .slice(0, left)
    .forEach((s) => s.squares++);
  return shares;
}

const expCdf = (x) => 1 - 2 ** -x;
const logNormCdf = (x) => x / (1 + x);

export function computeRank(stats) {
  const parts = [
    [stats.lastYearCommits ?? stats.commits ?? 0, 250, 2.5, expCdf],
    [stats.pullRequests ?? 0, 40, 3.0, expCdf],
    [stats.issues ?? 0, 20, 1.0, expCdf],
    [stats.repos ?? 0, 15, 1.5, logNormCdf],
    [stats.stars ?? 0, 30, 2.0, logNormCdf],
    [stats.followers ?? 0, 10, 0.8, logNormCdf],
  ];
  const weightSum = parts.reduce((n, p) => n + p[2], 0);
  const score = parts.reduce((n, [v, med, w, fn]) => n + w * fn(v / med), 0) / weightSum;
  const pct = Math.max(1, Math.min(99, (1 - score) * 100));
  const LEVELS = ['S', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+'];
  const CUTS = [5, 18, 30, 42, 55, 68, 82, 100];
  const level = LEVELS[CUTS.findIndex((c) => pct <= c)] ?? 'B';
  return { level, pct: Math.ceil(pct), fillRatio: Math.max(0.15, Math.min(0.96, score)) };
}

export function computeTrophies(stats, streakInfo, langCount) {
  const tiers = (val, thresholds) => {
    const ranks = ['C', 'B', 'B+', 'A', 'A+', 'S'];
    let idx = 0;
    for (let i = 0; i < thresholds.length; i++) {
      if (val >= thresholds[i]) idx = i + 1;
    }
    const level = Math.min(6, idx + 1);
    const next = thresholds[Math.min(idx, thresholds.length - 1)];
    const prev = idx > 0 ? thresholds[idx - 1] : 0;
    const progress = idx >= thresholds.length ? 1 : Math.min(1, Math.max(0.12, (val - prev) / Math.max(1, next - prev)));
    return { rank: ranks[Math.min(ranks.length - 1, idx)], level, progress, next };
  };

  return [
    { id: 'commits', label: 'Commits', icon: 'commit', value: stats.commits ?? 0, ...tiers(stats.commits ?? 0, [50, 150, 300, 600, 1200]) },
    { id: 'contribs', label: 'Contributions', icon: 'bolt', value: stats.allTimeContributions ?? 0, ...tiers(stats.allTimeContributions ?? 0, [100, 250, 500, 1000, 2500]) },
    { id: 'prs', label: 'Pull Requests', icon: 'pr', value: stats.pullRequests ?? 0, ...tiers(stats.pullRequests ?? 0, [5, 15, 35, 75, 150]) },
    { id: 'repos', label: 'Repositories', icon: 'repo', value: stats.repos ?? 0, ...tiers(stats.repos ?? 0, [5, 10, 20, 35, 60]) },
    { id: 'days', label: 'Active Days', icon: 'flame', value: streakInfo.activeDays ?? 0, ...tiers(streakInfo.activeDays ?? 0, [15, 40, 80, 150, 250]) },
    { id: 'langs', label: 'Polyglot', icon: 'code', value: langCount, ...tiers(langCount, [3, 5, 8, 11, 15]) },
  ];
}

export function formatShortDate(iso) {
  if (!iso) return '';
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateRange(run) {
  if (!run?.length) return 'no active days';
  if (run.length === 1) return formatShortDate(run[0].date);
  return `${formatShortDate(run[0].date)} – ${formatShortDate(run.at(-1).date)}`;
}
