// Living Data & Art Galleries (ALL WITH BOLD, IMMEDIATELY VISIBLE KINETIC ANIMATIONS!):
// 1. Hokusai "The Great Wave off Kanagawa" (1831) × Self-Drawing 52-Week Velocity Curve + Drifting Sakura
// 2. Monet "Water Lilies" (1906) × Rippling 53x7 Contribution Heatmap + Igniting 7-Day Longest Streak
// 3. Pastel Architectural 3D Contribution Maquette × All 94 3D Towers Actively Rising in a Rolling Wave!
// 4. Leonardo da Vinci "Vitruvian Man" (1490) × Animating Rank Ring + Growing Metric Bars
// 5. Pastel 10x10 Language Mosaic × All 100 Tiles Cascading Diagonally
import { createCard, fmt, mix, num, random } from '../lib/core.mjs';
import { formatDateRange, formatShortDate } from '../lib/data.mjs';

// 1. HOKUSAI GREAT WAVE × LIVE SELF-DRAWING WEEKLY VELOCITY CURVE
export function hokusaiVelocityCard(mode, { config, data, streakInfo, paintings }) {
  const c = createCard(1280, 384, mode);
  const T = c.T;
  const A = T.accents;
  const weeks = streakInfo.weeklyTotals ?? [];

  c.def(
    `<clipPath id="waveClip"><rect x="24" y="24" width="424" height="304" rx="14"/></clipPath>`,
    `<linearGradient id="velArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${A.periwinkle.main}" stop-opacity=".30"/><stop offset="100%" stop-color="${A.periwinkle.main}" stop-opacity=".02"/></linearGradient>`,
  );

  c.style(
    `.curveDraw{stroke-dasharray:2100;animation:cdraw 7.5s cubic-bezier(.35,0,.2,1) infinite}`,
    `@keyframes cdraw{0%{stroke-dashoffset:2100}42%,84%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:2100}}`,
    `.areaFade{animation:afade 7.5s ease-in-out infinite}`,
    `@keyframes afade{0%,10%{opacity:0}42%,84%{opacity:1}96%,100%{opacity:0}}`,
    `.peakRing{transform-box:fill-box;transform-origin:center;animation:pring 2.2s ease-out infinite}`,
    `@keyframes pring{0%{transform:scale(.5);opacity:1}100%{transform:scale(2.6);opacity:0}}`,
    `.petal{transform-box:fill-box;transform-origin:center;animation:pet 7s linear infinite}`,
    `@keyframes pet{0%{transform:translate(-20px,-20px) rotate(0deg);opacity:0}15%{opacity:.92}85%{opacity:.85}100%{transform:translate(190px,190px) rotate(260deg);opacity:0}}`,
  );

  // Left: REAL Hokusai Great Wave off Kanagawa (1831) rocking gently + drifting pink sakura petals!
  c.add(
    c.rect(20, 20, 432, 344, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1"`, 16),
    `<g clip-path="url(#waveClip)">`,
    paintings.greatWave
      ? `<image class="kenWave" x="16" y="18" width="450" height="320" href="${paintings.greatWave}" preserveAspectRatio="xMidYMid slice"/>`
      : c.rect(24, 24, 424, 304, A.periwinkle.soft),
    // Soft sakura petals gliding smoothly across Hokusai's sky!
    ...[
      [70, 45, 0], [160, 25, 1.4], [260, 40, 2.8], [110, 110, 4.1], [220, 85, 5.3], [320, 55, 0.8],
    ].map(
      ([sx, sy, d]) =>
        `<g class="petal" style="animation-delay:-${d}s"><path d="M${sx} ${sy} c5 -5 12 -2 9 6 c-3 5 -11 3 -9 -6 Z" fill="#F4C2CD"/></g>`,
    ),
    `</g>`,
    c.text(236, 351, 'Katsushika Hokusai · The Great Wave off Kanagawa, 1831', {
      size: 11.5,
      family: 'serif',
      italic: true,
      fill: T.sub,
      anchor: 'middle',
    }),
  );

  // Right: Clean Pastel Paper Velocity Chart with Self-Drawing Curve!
  const L = 492, R = 1236, TOP = 112, BOT = 294;
  c.add(
    c.text(L, 48, 'GITHUB VELOCITY · PAST 52 WEEKS', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }),
    c.text(L, 82, 'Weekly Contribution Rhythm', { size: 26, family: 'serif', fill: T.ink }),
    c.text(R, 76, `${fmt(data.total)} past year  ·  ${fmt(data.stats.allTimeContributions ?? data.total)} all-time`, {
      size: 13,
      bold: true,
      family: 'mono',
      fill: A.periwinkle.text,
      anchor: 'end',
    }),
  );

  const maxVal = Math.max(8, ...weeks.map((w) => w.total));
  const step = Math.ceil(maxVal / 4 / 5) * 5 || 5;
  const yMax = step * 4;
  const px = (i) => L + (i / Math.max(1, weeks.length - 1)) * (R - L);
  const py = (v) => BOT - (v / yMax) * (BOT - TOP);

  for (let v = 0; v <= yMax; v += step) {
    c.add(
      `<line x1="${L}" y1="${num(py(v))}" x2="${R}" y2="${num(py(v))}" stroke="${T.borderSoft}" stroke-dasharray="4 5"/>`,
      c.text(R + 8, py(v) + 4, String(v), { size: 11, family: 'mono', fill: T.muted }),
    );
  }
  weeks.forEach((w, i) => {
    if ((i % 10 === 0 && weeks.length - 1 - i >= 5) || i === weeks.length - 1) {
      c.add(c.text(px(i), BOT + 22, w.date.slice(2, 7), { size: 11.5, family: 'mono', fill: T.muted, anchor: 'middle' }));
    }
  });

  if (weeks.length > 1) {
    const pts = weeks.map((w, i) => [px(i), py(w.total)]);
    let curve = `M${num(pts[0][0])} ${num(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, Math.min(BOT, Math.max(TOP, p1[1] + (p2[1] - p0[1]) / 6))];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, Math.min(BOT, Math.max(TOP, p2[1] - (p3[1] - p1[1]) / 6))];
      curve += `C${num(c1[0])} ${num(c1[1])} ${num(c2[0])} ${num(c2[1])} ${num(p2[0])} ${num(p2[1])}`;
    }
    const peakIdx = weeks.reduce((best, w, i) => (w.total > weeks[best].total ? i : best), 0);
    const [bx, by] = pts[peakIdx];
    const pillX = Math.max(L, bx - 178);

    c.add(
      `<path d="${curve}L${R} ${BOT}L${L} ${BOT}Z" fill="url(#velArea)" class="areaFade"/>`,
      `<path d="${curve}" fill="none" stroke="${A.periwinkle.main}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="curveDraw"/>`,
      `<line x1="${L}" y1="${BOT}" x2="${R}" y2="${BOT}" stroke="${T.border}" stroke-width="1.4"/>`,
      `<circle cx="${num(bx)}" cy="${num(by)}" r="8" fill="none" stroke="${A.rose.main}" stroke-width="2" class="peakRing"/>`,
      `<circle cx="${num(bx)}" cy="${num(by)}" r="4.8" fill="${A.rose.main}" stroke="${T.surface}" stroke-width="2"/>`,
      c.rect(pillX, Math.max(TOP - 8, by - 14), 160, 26, A.rose.soft, ` stroke="${A.rose.border}" stroke-width="1"`, 13),
      c.text(pillX + 80, Math.max(TOP - 8, by - 14) + 17, `Peak: ${streakInfo.busiestWeek.total} / week`, {
        size: 11.5,
        bold: true,
        family: 'mono',
        fill: A.rose.text,
        anchor: 'middle',
      }),
    );
  }

  // Bottom clean stats strip
  c.add(
    c.text(L, 352, `${streakInfo.activeDays} active coding days  ·  Longest streak: ${streakInfo.longest.length} days  ·  Busiest day: ${streakInfo.busiestDay.count} commits`, {
      size: 12.8,
      fill: T.sub,
    }),
  );

  return c.finish(`Weekly Velocity Curve for @${config.username}`);
}

// 2. CLAUDE MONET "WATER LILIES" × RIPPLING PASTEL CONTRIBUTION HEATMAP + IGNITING STREAK
export function monetContributionsCard(mode, { config, data, streakInfo, paintings }) {
  const c = createCard(1280, 332, mode);
  const T = c.T;
  const A = T.accents;
  const inLongest = new Map(streakInfo.longest.map((d, i) => [d.date, i]));

  c.def(`<clipPath id="monetClip"><rect x="24" y="24" width="320" height="254" rx="14"/></clipPath>`);
  c.style(
    `.cPop{animation:cpop 9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}`,
    `@keyframes cpop{0%{opacity:0;transform:scale(0)}6%{opacity:1;transform:scale(1.18)}10%,84%{opacity:1;transform:scale(1)}92%,100%{opacity:0;transform:scale(0)}}`,
    `.stPop{animation:stpop 9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}`,
    `@keyframes stpop{0%,28%{opacity:0;transform:scale(0)}33%{opacity:1;transform:scale(1.45)}38%,84%{opacity:1;transform:scale(1)}92%,100%{opacity:0;transform:scale(0)}}`,
  );

  // Left: REAL Claude Monet "Water Lilies" (1906) gently gliding!
  c.add(
    c.rect(20, 20, 328, 292, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1"`, 16),
    `<g clip-path="url(#monetClip)">`,
    paintings.waterLilies
      ? `<image class="kenPan" x="14" y="18" width="354" height="280" href="${paintings.waterLilies}" preserveAspectRatio="xMidYMid slice"/>`
      : c.rect(24, 24, 320, 254, A.sage.soft),
    `</g>`,
    c.text(184, 299, 'Claude Monet · Water Lilies, 1906', {
      size: 11.5,
      family: 'serif',
      italic: true,
      fill: T.sub,
      anchor: 'middle',
    }),
  );

  // Right: 53x7 Contribution Heatmap rippling smoothly column-by-column in Monet pastels!
  const gx = 382;
  c.add(
    c.text(gx, 48, 'ANNUAL CONTRIBUTION CALENDAR', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }),
    c.text(gx, 80, `${fmt(data.total)} Contributions`, { size: 26, family: 'serif', fill: T.ink }),
    c.text(1246, 76, `Longest streak: ${streakInfo.longest.length} days (${formatDateRange(streakInfo.longest)})`, {
      size: 12.5,
      bold: true,
      family: 'mono',
      fill: A.rose.text,
      anchor: 'end',
    }),
  );

  const pitch = 16.3;
  const sq = 13;
  data.weeks.forEach((week, w) => {
    const first = new Date(`${week[0].date}T00:00:00Z`);
    if (w && first.getUTCDate() <= 7 && w < data.weeks.length - 2) {
      c.add(c.text(gx + w * pitch, 114, first.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }), { size: 11, family: 'mono', fill: T.muted }));
    }
    const delay = num(w * 0.042);
    for (const d of week) {
      const x = gx + w * pitch;
      const y = 126 + new Date(`${d.date}T00:00:00Z`).getUTCDay() * 16.5;
      c.add(c.rect(x, y, sq, sq, T.contrib[0], '', 3));
      if (d.level > 0) {
        c.add(c.rect(x, y, sq, sq, T.contrib[d.level], ` class="cPop" style="animation-delay:${delay}s"`, 3));
      }
      if (inLongest.has(d.date)) {
        const sDelay = num(inLongest.get(d.date) * 0.16);
        c.add(
          c.rect(
            x,
            y,
            sq,
            sq,
            A.rose.main,
            ` stroke="${T.ink}" stroke-width="1.3" class="stPop" style="animation-delay:${sDelay}s"`,
            3,
          ),
        );
      }
    }
  });

  // Legend & summary row
  c.add(c.text(gx, 286, 'Outlined pastel rose squares highlight longest streak', { size: 12.5, fill: T.sub }));
  const lx = 1094;
  c.add(c.text(lx, 286, 'Less', { size: 11.5, family: 'mono', fill: T.muted }));
  T.contrib.forEach((col, i) => c.add(c.rect(lx + 36 + i * 16, 276, 12, 12, col, '', 3)));
  c.add(c.text(lx + 122, 286, 'More', { size: 11.5, family: 'mono', fill: T.muted }));

  return c.finish(`Monet Pastel Contribution Calendar for @${config.username}: ${fmt(data.total)} contributions`);
}

// 3. PASTEL ARCHITECTURAL 3D CONTRIBUTION MAQUETTE (ALL 94 TOWERS ACTIVELY RISE IN 3D WAVE!)
export function pastelSkyline3dCard(mode, { config, data, streakInfo }) {
  const c = createCard(1280, 412, mode);
  const T = c.T;
  const A = T.accents;

  c.style(
    `.t3d{animation:t3d 9.5s cubic-bezier(.28,.84,.42,1) infinite}`,
    `@keyframes t3d{0%{opacity:0;transform:translateY(52px)}12%,82%{opacity:1;transform:translateY(0)}94%,100%{opacity:0;transform:translateY(36px)}}`,
  );

  c.add(
    c.text(32, 46, '3D ARCHITECTURAL MAQUETTE · REAL CONTRIBUTION DATA', {
      size: 11.5,
      bold: true,
      family: 'mono',
      fill: T.muted,
      letterSpacing: '1.6',
    }),
    c.text(32, 80, 'Isometric Contribution Skyline', { size: 26, family: 'serif', fill: T.ink }),
    c.rect(968, 28, 280, 32, A.apricot.soft, ` stroke="${A.apricot.border}" stroke-width="1"`, 16),
    c.text(1108, 48.5, `Peak: ${streakInfo.busiestDay.count} commits (${formatShortDate(streakInfo.busiestDay.date)})`, {
      size: 11.5,
      bold: true,
      family: 'mono',
      fill: A.apricot.text,
      anchor: 'middle',
    }),
  );

  const weeks = data.weeks;
  const WCount = weeks.length;
  const ax = 18.2, ay = 3.0, bx = -13.4, by = 11.0;
  const originX = 184, originY = 148;
  const hw = 7.3, hh = 4.2;
  const maxC = Math.max(4, streakInfo.busiestDay.count || 10);

  // Soft ceramic architectural baseplate
  const pTL = [originX - 14, originY - 10];
  const pTR = [originX + (WCount - 1) * ax + 18, originY + (WCount - 1) * ay - 8];
  const pBR = [originX + (WCount - 1) * ax + 6 * bx + 14, originY + (WCount - 1) * ay + 6 * by + 16];
  const pBL = [originX + 6 * bx - 18, originY + 6 * by + 12];
  c.add(
    `<polygon points="${[pTL, pTR, pBR, pBL].map((p) => `${num(p[0])},${num(p[1])}`).join(' ')}" fill="${T.surfaceAlt}" stroke="${T.border}" stroke-width="1.3"/>`,
  );

  // Harmonious Ceramic Pastel Height Palette (Periwinkle -> Sage -> Champagne Sand -> Dusty Rose!)
  const towerColors = (ratio) => {
    let base;
    if (ratio < 0.28) base = A.periwinkle.main;
    else if (ratio < 0.54) base = A.sage.main;
    else if (ratio < 0.78) base = A.sand.main;
    else base = A.rose.main;
    return {
      top: mix(base, '#FFFFFF', mode === 'dark' ? 0.28 : 0.36),
      left: base,
      right: mix(base, '#24211E', mode === 'dark' ? 0.36 : 0.22),
    };
  };

  // Flat zero-commit base diamonds
  const flats = [];
  for (let d = 0; d < 7; d++) {
    for (let w = 0; w < WCount; w++) {
      const day = weeks[w]?.[d];
      if (!day || day.count > 0) continue;
      const cx = originX + w * ax + d * bx;
      const cy = originY + w * ay + d * by;
      flats.push(`M${num(cx)} ${num(cy - hh)}L${num(cx + hw)} ${num(cy)}L${num(cx)} ${num(cy + hh)}L${num(cx - hw)} ${num(cy)}Z`);
    }
  }
  if (flats.length) c.add(`<path d="${flats.join('')}" fill="${T.contrib[0]}" opacity=".85"/>`);

  // Painter's order 3D towers — EVERY SINGLE TOWER ANIMATES RISING IN A ROLLING DIAGONAL WAVE!
  for (let d = 0; d < 7; d++) {
    for (let w = 0; w < WCount; w++) {
      const day = weeks[w]?.[d];
      if (!day || day.count === 0) continue;
      const cx = originX + w * ax + d * bx;
      const cy = originY + w * ay + d * by;
      const ratio = Math.pow(day.count / maxC, 0.58);
      const h = 12 + ratio * 108;
      const col = towerColors(ratio);
      const topY = cy - h;
      const delay = num(w * 0.04 + d * 0.06);
      c.add(
        `<g class="t3d" style="animation-delay:${delay}s">` +
          `<polygon points="${num(cx - hw)},${num(topY)} ${num(cx)},${num(topY + hh)} ${num(cx)},${num(cy + hh)} ${num(cx - hw)},${num(cy)}" fill="${col.left}"/>` +
          `<polygon points="${num(cx + hw)},${num(topY)} ${num(cx)},${num(topY + hh)} ${num(cx)},${num(cy + hh)} ${num(cx + hw)},${num(cy)}" fill="${col.right}"/>` +
          `<polygon points="${num(cx)},${num(topY - hh)} ${num(cx + hw)},${num(topY)} ${num(cx)},${num(topY + hh)} ${num(cx - hw)},${num(topY)}" fill="${col.top}"/>` +
          `</g>`,
      );
    }
  }

  // Bottom Legend
  c.add(c.text(32, 386, `${fmt(data.total)} contributions across ${streakInfo.activeDays} active days`, { size: 13, fill: T.sub }));
  const leg = [
    [A.periwinkle.main, 'Low'],
    [A.sage.main, 'Moderate'],
    [A.sand.main, 'High'],
    [A.rose.main, 'Peak'],
  ];
  let lx = 900;
  for (const [col, name] of leg) {
    c.add(c.rect(lx, 375, 11, 11, col, '', 3), c.text(lx + 17, 385, name, { size: 12, family: 'mono', fill: T.sub }));
    lx += 90;
  }

  return c.finish(`Pastel 3D Isometric Contribution Skyline for @${config.username}`);
}

// 4. LEONARDO DA VINCI "VITRUVIAN MAN" × ANIMATING RANK RING & METRICS (HALF-WIDTH)
export function davinciMetricsCard(mode, { config, data, rankInfo, streakInfo, paintings }) {
  const c = createCard(630, 382, mode);
  const T = c.T;
  const A = T.accents;

  const cx = 486, cy = 204, r = 68;
  const circ = 2 * Math.PI * r;
  const targetOffset = circ * (1 - rankInfo.fillRatio);

  c.def(`<clipPath id="vitClip"><circle cx="${cx}" cy="${cy}" r="94"/></clipPath>`);
  c.style(
    `.arcDraw{animation:adraw 6.5s cubic-bezier(.35,0,.2,1) infinite}`,
    `@keyframes adraw{0%{stroke-dashoffset:${num(circ)}}28%,82%{stroke-dashoffset:${num(targetOffset)}}95%,100%{stroke-dashoffset:${num(circ)}}}`,
    `.orbitCW{transform-origin:${cx}px ${cy}px;animation:ocw 12s linear infinite}`,
    `@keyframes ocw{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`,
    `.mGrow{transform-box:fill-box;transform-origin:left center;animation:mg 6.5s cubic-bezier(.35,0,.2,1) infinite}`,
    `@keyframes mg{0%{transform:scaleX(0)}26%,82%{transform:scaleX(1)}95%,100%{transform:scaleX(0)}}`,
  );

  // Subtle Real Da Vinci "Vitruvian Man" parchment circle watermark on right!
  if (paintings.vitruvian) {
    c.add(
      `<g clip-path="url(#vitClip)" opacity="${mode === 'dark' ? '.14' : '.16'}">`,
      `<image x="${cx - 96}" y="${cy - 96}" width="192" height="192" href="${paintings.vitruvian}" preserveAspectRatio="xMidYMid slice"/>`,
      `</g>`,
    );
  }

  c.add(
    c.text(28, 44, 'GITHUB OVERVIEW · VITRUVIAN STUDY', { size: 11, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.5' }),
    c.text(28, 76, `@${config.username} Metrics`, { size: 24, family: 'serif', fill: T.ink }),
  );

  // Left: 5 Animated Pastel Metric Bars
  const rows = [
    { label: 'All-time Contribs', val: fmt(data.stats.allTimeContributions ?? data.total), pct: 0.92, acc: A.apricot },
    { label: 'Total Commits', val: fmt(data.stats.commits), pct: 0.84, acc: A.periwinkle },
    { label: 'Pull Requests', val: fmt(data.stats.pullRequests), pct: 0.68, acc: A.sage },
    { label: 'Repositories', val: fmt(data.stats.repos), pct: 0.62, acc: A.lavender },
    { label: 'Active Days (1Y)', val: `${streakInfo.activeDays} days`, pct: 0.74, acc: A.rose },
  ];

  rows.forEach((row, i) => {
    const y = 120 + i * 48;
    const barW = 296;
    c.add(
      c.text(28, y, row.label, { size: 13.5, fill: T.sub }),
      c.text(28 + barW, y, row.val, { size: 14, bold: true, family: 'mono', fill: row.acc.text, anchor: 'end' }),
      c.rect(28, y + 9, barW, 8, T.surfaceAlt, '', 4),
      c.rect(28, y + 9, Math.round(barW * row.pct), 8, row.acc.main, ` class="mGrow" style="animation-delay:${num(i * 0.14)}s"`, 4),
    );
  });

  // Right: Actively Animating Rank Gauge + Rotating Brass Compass Ring
  c.add(
    `<g class="orbitCW">`,
    `<circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="${A.sand.main}" stroke-width="1.3" stroke-dasharray="10 8" opacity=".65"/>`,
    `<circle cx="${cx + 88}" cy="${cy}" r="4.5" fill="${A.apricot.main}"/>`,
    `</g>`,
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${T.surfaceAlt}" stroke-width="10"/>`,
    `<circle class="arcDraw" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${A.periwinkle.main}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${num(circ)}" transform="rotate(-90 ${cx} ${cy})"/>`,
    c.text(cx, cy + 14, rankInfo.level, { size: 42, family: 'serif', fill: T.ink, anchor: 'middle' }),
    c.text(cx, cy + 36, `Top ${rankInfo.pct}%`, { size: 12, bold: true, family: 'mono', fill: A.periwinkle.text, anchor: 'middle' }),
    c.text(cx, 352, 'Leonardo da Vinci · 1490', { size: 11.5, family: 'serif', italic: true, fill: T.muted, anchor: 'middle' }),
  );

  return c.finish(`GitHub Metrics & Rank ${rankInfo.level} for @${config.username}`);
}

// 5. PASTEL 10x10 LANGUAGE MOSAIC (ALL 100 SQUARES VISIBLY CASCADE DIAGONALLY!)
export function pastelLanguagesCard(mode, { langShares }) {
  const c = createCard(630, 382, mode);
  const T = c.T;
  const A = T.accents;

  c.style(
    `.sqWave{animation:sqw 8.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}`,
    `@keyframes sqw{0%{opacity:0;transform:scale(0)}8%{opacity:1;transform:scale(1.16)}13%,82%{opacity:1;transform:scale(1)}92%,100%{opacity:0;transform:scale(0)}}`,
  );

  c.add(
    c.text(28, 44, 'CODEBASE BREAKDOWN · 100 TILES', { size: 11, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.5' }),
    c.text(28, 76, 'Languages Palette', { size: 24, family: 'serif', fill: T.ink }),
  );

  const palette = [A.sand.main, A.periwinkle.main, A.apricot.main, A.sage.main, A.lavender.main, A.rose.main];
  const squares = langShares.flatMap((s, i) => Array(s.squares).fill(palette[i % palette.length]));

  for (let i = 0; i < 100; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const x = 28 + col * 26.5;
    const y = 98 + row * 26.5;
    const delay = num((col + row) * 0.08);
    c.add(c.rect(x, y, 22, 22, T.surfaceAlt, '', 5));
    if (squares[i]) {
      c.add(c.rect(x, y, 22, 22, squares[i], ` class="sqWave" style="animation-delay:${delay}s"`, 5));
    }
  }

  langShares.forEach((s, i) => {
    const y = 122 + i * 40;
    const col = palette[i % palette.length];
    c.add(
      c.rect(322, y - 13, 14, 14, col, '', 4),
      c.fitText(346, y - 1, s.name, 175, { size: 15, bold: i < 2, fill: T.ink }),
      c.text(600, y - 1, s.exact < 1 ? '<1%' : `${Math.round(s.exact)}%`, { size: 14, bold: true, family: 'mono', fill: T.sub, anchor: 'end' }),
      c.rect(346, y + 8, 254, 4, T.surfaceAlt, '', 2),
      c.rect(346, y + 8, Math.max(8, Math.round((s.exact / 100) * 254)), 4, col, '', 2),
    );
  });

  return c.finish(`Languages: ${langShares.map((s) => `${s.name} ${Math.round(s.exact)}%`).join(', ')}`);
}
