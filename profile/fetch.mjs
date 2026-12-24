// Fetches real GitHub GraphQL stats, language breakdown, all-time commits,
// and 53-week contribution calendar into profile/data/github.json.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.log('No GITHUB_TOKEN set: skipping live fetch. Renderer will use cached or sample data.');
  process.exit(0);
}

const config = JSON.parse(await readFile(new URL('./config.json', import.meta.url), 'utf8'));
const username = config.username;

async function gql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      authorization: `bearer ${token}`,
      'content-type': 'application/json',
      'user-agent': 'huutriet-profile-cards',
    },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json();
  if (!res.ok || body.errors) {
    throw new Error(`GitHub GraphQL ${res.status}: ${JSON.stringify(body.errors ?? body.message)}`);
  }
  return body.data;
}

const { user } = await gql(
  `query($login: String!) {
    user(login: $login) {
      login
      createdAt
      followers { totalCount }
      following { totalCount }
      pullRequests { totalCount }
      issues { totalCount }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        totalRepositoryContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }`,
  { login: username },
);

let repos = 0;
let stars = 0;
let forks = 0;
const languages = {};
const repoLangCounts = {};
const topRepos = [];

for (let cursor = null, more = true; more; ) {
  const data = await gql(
    `query($login: String!, $cursor: String) {
      user(login: $login) {
        repositories(first: 100, after: $cursor, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          pageInfo { hasNextPage endCursor }
          nodes {
            name
            isPrivate
            stargazerCount
            forkCount
            primaryLanguage { name }
            languages(first: 20, orderBy: { field: SIZE, direction: DESC }) {
              edges { size node { name } }
            }
          }
        }
      }
    }`,
    { login: username, cursor },
  );
  const page = data.user.repositories;
  repos = page.totalCount;
  for (const repo of page.nodes) {
    stars += repo.stargazerCount;
    forks += repo.forkCount;
    if (repo.primaryLanguage?.name) {
      repoLangCounts[repo.primaryLanguage.name] = (repoLangCounts[repo.primaryLanguage.name] ?? 0) + 1;
    }
    for (const { size, node } of repo.languages.edges) {
      languages[node.name] = (languages[node.name] ?? 0) + size;
    }
    if (!repo.isPrivate) {
      topRepos.push({
        name: repo.name,
        stars: repo.stargazerCount,
        forks: repo.forkCount,
        language: repo.primaryLanguage?.name ?? null,
      });
    }
  }
  more = page.pageInfo.hasNextPage;
  cursor = page.pageInfo.endCursor;
}

// Sum commits & total contributions year by year across full GitHub lifetime.
const startYear = new Date(user.createdAt).getUTCFullYear();
const nowYear = new Date().getUTCFullYear();
let totalCommitsAllTime = 0;
let totalContributionsAllTime = 0;
const years = [];

for (let year = startYear; year <= nowYear; year++) {
  const data = await gql(
    `query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          restrictedContributionsCount
          contributionCalendar { totalContributions }
        }
      }
    }`,
    { login: username, from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` },
  );
  const cc = data.user.contributionsCollection;
  totalCommitsAllTime += cc.totalCommitContributions;
  const yrTotal = cc.contributionCalendar.totalContributions;
  totalContributionsAllTime += yrTotal;
  years.push({ year, total: yrTotal, commits: cc.totalCommitContributions });
}

const LEVELS = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
const calendar = user.contributionsCollection.contributionCalendar;
const weeks = calendar.weeks.map((w) =>
  w.contributionDays.map((d) => ({
    date: d.date,
    count: d.contributionCount,
    level: Math.max(0, LEVELS.indexOf(d.contributionLevel)),
  })),
);

const out = {
  fetchedAt: new Date().toISOString(),
  createdAt: user.createdAt,
  stats: {
    commits: totalCommitsAllTime,
    lastYearCommits: user.contributionsCollection.totalCommitContributions,
    pullRequests: user.pullRequests.totalCount,
    issues: user.issues.totalCount,
    stars,
    forks,
    repos,
    publicRepos: topRepos.length,
    followers: user.followers.totalCount,
    following: user.following.totalCount,
    allTimeContributions: totalContributionsAllTime,
  },
  years,
  languages,
  repoLangCounts,
  total: calendar.totalContributions,
  weeks,
};

const dir = new URL('./data/', import.meta.url);
await mkdir(dir, { recursive: true });
await writeFile(new URL('github.json', dir), JSON.stringify(out, null, 2));
console.log(
  `Fetched live GitHub data for @${username}: ${totalCommitsAllTime} commits, ${user.pullRequests.totalCount} PRs, ${repos} repos, ${calendar.totalContributions} contributions (1y), ${totalContributionsAllTime} all-time.`,
);
