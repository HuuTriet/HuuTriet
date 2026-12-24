// Editorial Top Galleries:
// 1. Hero — Editorial Portrait + Real Van Gogh "The Starry Night" (1889) + Sliding Role Ticker
// 2. Quick Links — 4 Clickable Pastel Cards (Google Drive CV, LinkedIn, Email, Live Portal) with wave ripple
// 3. About & Journey — Real Michelangelo "The Creation of Adam" (1512) + Tracing Timeline
// 4. Curriculum Vitae — Real Gustav Klimt "The Kiss" (1907) + Complete Real CV (ZERO GRADES!) -> links to Google Drive
import { createCard, num, random, textWidth, wrap } from '../lib/core.mjs';
import { logo } from '../lib/icons.mjs';

// 1. HERO: EDITORIAL PORTRAIT × VINCENT VAN GOGH "THE STARRY NIGHT" (1889)
export function heroCard(mode, { config, portrait, paintings }) {
  const c = createCard(1280, 424, mode);
  const T = c.T;
  const A = T.accents;

  c.def(
    `<clipPath id="portClip"><rect x="34" y="34" width="268" height="320" rx="14"/></clipPath>`,
    `<clipPath id="vgClip"><rect x="928" y="28" width="324" height="340" rx="14"/></clipPath>`,
    `<linearGradient id="vgFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${T.surface}" stop-opacity="0"/><stop offset="82%" stop-color="${T.surface}" stop-opacity="0"/><stop offset="100%" stop-color="#141824" stop-opacity=".55"/></linearGradient>`,
  );

  c.style(
    `.lineDraw{transform-box:fill-box;transform-origin:left center;animation:ldraw 6s cubic-bezier(.4,0,.2,1) infinite}`,
    `@keyframes ldraw{0%{transform:scaleX(0)}22%,82%{transform:scaleX(1)}94%,100%{transform:scaleX(0)}}`,
    `.mote{transform-box:fill-box;transform-origin:center;animation:mote 5.5s ease-in-out infinite}`,
    `@keyframes mote{0%{transform:translateY(28px) scale(.6);opacity:0}25%{opacity:.9}75%{opacity:.75}100%{transform:translateY(-48px) scale(1.1);opacity:0}}`,
    `.tl0{animation:tl0 10.5s ease-in-out infinite}.tl1{animation:tl1 10.5s ease-in-out infinite}.tl2{animation:tl2 10.5s ease-in-out infinite}`,
    `@keyframes tl0{0%,28%{opacity:1;transform:translateY(0)}33%,95%{opacity:0;transform:translateY(-10px)}100%{opacity:1;transform:translateY(0)}}`,
    `@keyframes tl1{0%,30%{opacity:0;transform:translateY(10px)}35%,61%{opacity:1;transform:translateY(0)}66%,100%{opacity:0;transform:translateY(-10px)}}`,
    `@keyframes tl2{0%,63%{opacity:0;transform:translateY(10px)}68%,94%{opacity:1;transform:translateY(0)}99%,100%{opacity:0;transform:translateY(-10px)}}`,
    `.badgeIn{animation:bin 7s ease-in-out infinite}`,
    `@keyframes bin{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}`,
  );

  // Left: Clean Matted Studio Portrait (D:\cv\triet.jpg editorial-graded)
  c.add(
    c.rect(28, 28, 280, 368, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1.2"`, 16),
    `<g clip-path="url(#portClip)">`,
    portrait ? `<image x="34" y="34" width="268" height="320" href="${portrait}" preserveAspectRatio="xMidYMin slice"/>` : '',
    `</g>`,
    c.text(168, 378, `${config.location}  ·  @${config.username}`, {
      size: 12,
      family: 'mono',
      fill: T.sub,
      anchor: 'middle',
    }),
  );

  // Center: Editorial Human Typography (ZERO AI emojis, ZERO hype!)
  const cx = 338;
  const cw = 560;

  // Calm availability pill
  const stText = config.status || 'Open to opportunities';
  const stW = textWidth(stText, 13, 'sans') + 52;
  c.add(
    c.rect(cx, 38, stW, 28, A.sage.soft, ` stroke="${A.sage.border}" stroke-width="1.2"`, 14),
    `<circle cx="${cx + 16}" cy="52" r="4.2" fill="${A.sage.main}" class="dotPulse" style="transform-box:fill-box;transform-origin:center"/>`,
    c.text(cx + 29, 56.5, stText, { size: 12.5, bold: true, fill: A.sage.text }),
  );

  // Editorial Serif Name
  c.add(
    c.text(cx, 124, config.fullName, { size: 46, family: 'serif', fill: T.ink }),
    // Animated pastel accent hairline drawing itself beneath the name!
    c.rect(cx, 138, 136, 3, A.apricot.main, ' class="lineDraw"', 1.5),
    c.fitText(cx, 174, config.role, cw - 8, { size: 15.5, bold: true, fill: T.sub }),
  );

  // Clean restrained credentials row (3 soft pastel pills — zero clash!)
  const pills = [
    { label: 'FPT Software · .NET Alumni', acc: A.periwinkle },
    { label: 'Founder · LifeTrack Tech', acc: A.sage },
    { label: 'ARTERA HOME · Design', acc: A.apricot },
  ];
  let px = cx;
  pills.forEach((p, idx) => {
    const pw = textWidth(p.label, 12.5, 'sans') + 22;
    c.add(
      `<g class="badgeIn" style="animation-delay:${num(idx * 0.6)}s">`,
      c.rect(px, 196, pw, 28, p.acc.soft, ` stroke="${p.acc.border}" stroke-width="1"`, 14),
      c.text(px + pw / 2, 214.5, p.label, { size: 12, bold: true, fill: p.acc.text, anchor: 'middle' }),
      `</g>`,
    );
    px += pw + 8;
  });

  // Natural human intro paragraph
  const bioLines = wrap(
    'Software Engineering senior at FPT University Da Nang and TAR UMT Malaysia exchange alumnus — building scalable .NET & NestJS backends, React interfaces, and thoughtful visual design.',
    64,
    3,
  );
  bioLines.forEach((ln, i) => {
    c.add(c.text(cx, 258 + i * 24, ln, { size: 14.8, fill: T.sub }));
  });

  // Smooth Animated Sliding Role Carousel Box
  const ty = 342;
  c.add(
    c.rect(cx, ty, cw, 48, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1.2"`, 12),
    c.rect(cx, ty, 4, 48, A.periwinkle.main, '', 2),
  );
  const taglines = (config.taglines ?? []).slice(0, 3);
  taglines.forEach((line, i) => {
    c.add(
      `<g class="tl${i}"${i > 0 ? ' opacity="0"' : ''}>`,
      c.fitText(cx + 20, ty + 29, line, cw - 36, { size: 14, bold: true, fill: T.ink }),
      `</g>`,
    );
  });

  // Far-Right: REAL Van Gogh "The Starry Night" (1889) smoothly gliding (Ken Burns) + rising golden motes!
  c.add(
    c.rect(922, 22, 336, 376, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1.2"`, 16),
    `<g clip-path="url(#vgClip)">`,
    paintings.starryNight
      ? `<image class="kenPan" x="920" y="20" width="356" height="368" href="${paintings.starryNight}" preserveAspectRatio="xMidYMid slice"/>`
      : c.rect(928, 28, 324, 340, A.periwinkle.soft),
    c.rect(928, 28, 324, 340, 'url(#vgFade)'),
    // Subtle sunlit floating gold-dust motes drifting gently upward over the Starry Night canvas
    ...[
      [970, 220, 3.2, 0], [1038, 175, 2.8, 1.1], [1110, 240, 3.6, 2.2],
      [1175, 190, 2.6, 3.3], [1222, 260, 3.0, 0.7], [1065, 290, 2.5, 4.0],
    ].map(
      ([mx, my, mr, d]) =>
        `<circle cx="${mx}" cy="${my}" r="${mr}" fill="#FAF0CA" class="mote" style="animation-delay:${d}s"/>`,
    ),
    `</g>`,
    c.text(1090, 386, 'Vincent van Gogh · The Starry Night, 1889', {
      size: 11.5,
      family: 'serif',
      italic: true,
      fill: T.sub,
      anchor: 'middle',
    }),
  );

  return c.finish(`${config.fullName} — Software Engineer & Designer`);
}

// 2. FOUR CLICKABLE PASTEL NAVIGATION CARDS (Google Drive CV, LinkedIn, Email, Live Portal)
export function linkCard(mode, item, index) {
  const c = createCard(308, 88, mode);
  const T = c.T;
  const acc = T.accents[item.accent] ?? T.accents.periwinkle;
  const delay = num(index * 0.55);

  c.style(
    `.barWave{transform-origin:0 0;animation:bw 5.5s cubic-bezier(.4,0,.2,1) ${delay}s infinite}`,
    `@keyframes bw{0%{transform:scaleX(0);opacity:.4}24%,74%{transform:scaleX(1);opacity:1}92%,100%{transform:scaleX(0);opacity:.3}}`,
    `.icoLift{animation:il 5.5s ease-in-out ${delay}s infinite}`,
    `@keyframes il{0%,15%,55%,100%{transform:translateY(0)}32%{transform:translateY(-4px)}}`,
  );

  c.add(
    // Animated pastel accent ribbon across top
    c.rect(0, 0, 308, 4, acc.main, ' class="barWave"'),
    // Soft tinted icon circle lifting cleanly in staggered wave
    `<g class="icoLift">`,
    `<circle cx="44" cy="46" r="22" fill="${acc.soft}" stroke="${acc.border}" stroke-width="1.2"/>`,
    logo(item.icon, 32, 34, 24, acc.text),
    `</g>`,
    c.fitText(80, 41, item.label, 195, { size: 16.5, bold: true, fill: T.ink }),
    c.fitText(80, 62, item.handle, 200, { size: 12.5, family: 'mono', fill: T.sub }),
    c.text(286, 51, '↗', { size: 16, bold: true, fill: acc.main, anchor: 'end' }),
  );

  return c.finish(`${item.label}: ${item.handle}`);
}

// 3. ABOUT & JOURNEY × REAL MICHELANGELO "THE CREATION OF ADAM" (1512)
export function aboutCard(mode, { config, paintings }) {
  const c = createCard(1280, 446, mode);
  const T = c.T;
  const A = T.accents;
  const items = config.about?.journey ?? [];

  c.def(
    `<clipPath id="adamClip"><rect x="24" y="22" width="1232" height="134" rx="12"/></clipPath>`,
    `<radialGradient id="touchGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFBEB" stop-opacity=".95"/><stop offset="45%" stop-color="#E8D19A" stop-opacity=".45"/><stop offset="100%" stop-color="#E8D19A" stop-opacity="0"/></radialGradient>`,
  );

  c.style(
    `.adamPan{transform-box:fill-box;transform-origin:center;animation:apan 11s ease-in-out infinite alternate}`,
    `@keyframes apan{0%{transform:translateX(0) scale(1.04)}100%{transform:translateX(-14px) scale(1.10)}}`,
    `.touchRing{transform-box:fill-box;transform-origin:center;animation:tring 3.2s ease-out infinite}`,
    `@keyframes tring{0%{transform:scale(.4);opacity:.95}100%{transform:scale(2.5);opacity:0}}`,
    `.spineTrace{stroke-dasharray:220;animation:strace 7s ease-in-out infinite}`,
    `@keyframes strace{0%{stroke-dashoffset:220}35%,84%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:220}}`,
    `.traveler{animation:trav 7s ease-in-out infinite}`,
    `@keyframes trav{0%{transform:translateY(0);opacity:0}8%{opacity:1}78%{transform:translateY(204px);opacity:1}92%,100%{transform:translateY(204px);opacity:0}}`,
  );

  // Top Panoramic Real Michelangelo Fresco Strip (softly pastel-graded + subtle warm pulse at fingertips)
  c.add(
    `<g clip-path="url(#adamClip)">`,
    paintings.creationOfAdam
      ? `<image class="adamPan" x="16" y="14" width="1272" height="156" href="${paintings.creationOfAdam}" preserveAspectRatio="xMidYMid slice"/>`
      : c.rect(24, 22, 1232, 134, A.apricot.soft),
    // Subtle dark scrim at bottom-right corner for crisp caption
    `<rect x="920" y="124" width="336" height="32" fill="rgba(26,24,22,0.52)"/>`,
    // Delicate warm light bloom right where Michelangelo's painted fingertips nearly meet!
    `<circle cx="522" cy="64" r="22" fill="url(#touchGlow)" class="dotPulse" style="transform-box:fill-box;transform-origin:center"/>`,
    `<circle cx="522" cy="64" r="13" fill="none" stroke="#FFFBEB" stroke-width="1.6" class="touchRing"/>`,
    c.text(1240, 144, 'Michelangelo · The Creation of Adam, 1512', {
      size: 11.5,
      family: 'serif',
      italic: true,
      fill: '#FAF7F2',
      anchor: 'end',
    }),
    `</g>`,
    `<rect x="24" y="22" width="1232" height="134" rx="12" fill="none" stroke="${T.border}" stroke-width="1"/>`,
  );

  // Left Column (380px): Clean Human About Note
  const lx = 34;
  c.add(
    c.text(lx, 198, 'ABOUT', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.8' }),
    c.text(lx, 230, 'Engineering with craft.', { size: 25, family: 'serif', fill: T.ink }),
  );
  const bio = config.about?.bio ?? [];
  let by = 264;
  bio.forEach((para) => {
    const lines = wrap(para, 42, 4);
    lines.forEach((ln) => {
      c.add(c.text(lx, by, ln, { size: 14, fill: T.sub }));
      by += 22;
    });
    by += 10;
  });

  // Vertical hairline divider
  c.add(`<line x1="436" y1="184" x2="436" y2="418" stroke="${T.borderSoft}" stroke-width="1.4"/>`);

  // Right Column: 5-Era Animated Journey Timeline (2026 -> 2022)
  const railX = 526;
  const startY = 200;
  const rowH = 51;

  c.add(
    `<line x1="${railX}" y1="${startY}" x2="${railX}" y2="${startY + (items.length - 1) * rowH}" stroke="${T.border}" stroke-width="2"/>`,
    `<line x1="${railX}" y1="${startY}" x2="${railX}" y2="${startY + (items.length - 1) * rowH}" stroke="${A.apricot.main}" stroke-width="2.5" class="spineTrace"/>`,
    `<circle cx="${railX}" cy="${startY}" r="5.5" fill="${A.apricot.main}" class="traveler"/>`,
  );

  items.forEach((it, i) => {
    const y = startY + i * rowH;
    const acc = A[it.accent] ?? A.periwinkle;
    c.add(
      c.text(railX - 20, y + 5, it.year, { size: 14.5, bold: true, family: 'mono', fill: acc.text, anchor: 'end' }),
      `<circle cx="${railX}" cy="${y}" r="5.5" fill="${T.surface}" stroke="${acc.main}" stroke-width="2.5"/>`,
      c.fitText(railX + 22, y + 1, it.title, 700, { size: 15, bold: true, fill: T.ink }),
      c.fitText(railX + 22, y + 21, it.detail, 700, { size: 13, fill: T.sub }),
    );
  });

  return c.finish(`About & Journey of ${config.fullName}`);
}

// 4. CURRICULUM VITAE × REAL GUSTAV KLIMT "THE KISS" (1907) — STRICTLY ZERO GRADES!
// Entire card links straight to the user's Google Drive CV folder!
export function cvCard(mode, { config, paintings }) {
  const c = createCard(1280, 876, mode);
  const T = c.T;
  const A = T.accents;
  const cv = config.cv;

  c.def(
    `<clipPath id="klimtClip"><rect x="24" y="24" width="174" height="796" rx="12"/></clipPath>`,
    `<linearGradient id="silkSheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="50%" stop-color="#fff" stop-opacity=".55"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
  );

  c.style(
    `.barGrow{transform-box:fill-box;transform-origin:left center;animation:bgrow 8s cubic-bezier(.35,0,.15,1) infinite}`,
    `@keyframes bgrow{0%{transform:scaleX(0)}22%,82%{transform:scaleX(1)}94%,100%{transform:scaleX(0)}}`,
    `.goldFloat{animation:gfl 6s ease-in-out infinite}`,
    `@keyframes gfl{0%{transform:translateY(34px);opacity:0}30%{opacity:.85}75%{opacity:.7}100%{transform:translateY(-44px);opacity:0}}`,
  );

  // Left Vertical Museum Strip: REAL Gustav Klimt "The Kiss" (1907) gently gliding vertically!
  c.add(
    `<g clip-path="url(#klimtClip)">`,
    paintings.theKiss
      ? `<image class="kenVert" x="18" y="16" width="188" height="836" href="${paintings.theKiss}" preserveAspectRatio="xMidYMid slice"/>`
      : c.rect(24, 24, 174, 796, A.sand.soft),
    // Subtle floating gold dust motes over Klimt artwork
    ...[
      [58, 180, 3, 0], [134, 310, 2.8, 1.4], [82, 470, 3.4, 2.6], [148, 620, 2.6, 3.8], [104, 240, 2.5, 4.8],
    ].map(([gx, gy, gr, d]) => `<circle cx="${gx}" cy="${gy}" r="${gr}" fill="#FBF3D5" class="goldFloat" style="animation-delay:${d}s"/>`),
    `</g>`,
    `<rect x="24" y="24" width="174" height="796" rx="12" fill="none" stroke="${T.border}" stroke-width="1"/>`,
    c.text(111, 844, 'Gustav Klimt · 1907', { size: 11.5, family: 'serif', italic: true, fill: T.sub, anchor: 'middle' }),
  );

  // Main Editorial CV Content Area (x = 228..1246)
  const L = 230;
  const R = 1246;
  const splitX = 760;

  // Header + Google Drive CV Button
  c.add(
    c.text(L, 52, 'CURRICULUM VITAE', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.8' }),
    c.text(L, 88, config.fullName, { size: 32, family: 'serif', fill: T.ink }),
    c.fitText(L, 114, cv.headline, 720, { size: 14.5, fill: T.sub }),
    // Clickable Google Drive CV pill top-right
    c.rect(R - 252, 42, 252, 38, A.apricot.soft, ` stroke="${A.apricot.main}" stroke-width="1.3"`, 19),
    c.text(R - 126, 66, 'Open Full CV · Google Drive ↗', { size: 13, bold: true, fill: A.apricot.text, anchor: 'middle' }),
    `<line x1="${L}" y1="134" x2="${R}" y2="134" stroke="${T.border}" stroke-width="1.2"/>`,
    `<line x1="${splitX}" y1="154" x2="${splitX}" y2="848" stroke="${T.borderSoft}" stroke-width="1.2"/>`,
  );

  // ============ LEFT CV COLUMN: EXPERIENCE (4 ROLES) + HONORS (NO SCORES!) ============
  c.add(c.text(L, 174, 'WORK EXPERIENCE', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }));

  let ey = 208;
  (cv.experience ?? []).forEach((exp) => {
    const acc = A[exp.accent] ?? A.periwinkle;
    c.add(
      c.rect(L, ey - 12, 4, 16, acc.main, '', 2),
      c.fitText(L + 16, ey + 1, exp.role, 340, { size: 15.5, bold: true, fill: T.ink }),
      c.text(splitX - 24, ey + 1, exp.period, { size: 11.5, family: 'mono', fill: acc.text, anchor: 'end' }),
      c.fitText(L + 16, ey + 22, exp.org, 480, { size: 13.5, bold: true, fill: T.sub }),
    );
    let by = ey + 44;
    for (const b of exp.bullets ?? []) {
      const lines = wrap(b, 56, 2);
      c.add(`<circle cx="${L + 21}" cy="${by - 4.5}" r="2.2" fill="${acc.main}"/>`);
      lines.forEach((ln, k) => {
        c.add(c.text(L + 31, by + k * 18, ln, { size: 13, fill: T.sub }));
      });
      by += lines.length * 18 + 6;
    }
    ey = by + 12;
  });

  // Honors & Awards (STRICTLY ZERO GRADES / ZERO TEST SCORES!)
  const awY = Math.max(ey + 6, 622);
  c.add(
    `<line x1="${L}" y1="${awY - 16}" x2="${splitX - 24}" y2="${awY - 16}" stroke="${T.borderSoft}" stroke-width="1.2"/>`,
    c.text(L, awY + 4, 'HONORS & AWARDS', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }),
  );
  (cv.awards ?? []).forEach((aw, i) => {
    const y = awY + 26 + i * 54;
    const acc = i === 0 ? A.sand : A.periwinkle;
    c.add(
      c.rect(L, y, splitX - L - 24, 44, acc.soft, ` stroke="${acc.border}" stroke-width="1"`, 10),
      c.fitText(L + 16, y + 19, aw.title, splitX - L - 56, { size: 13.8, bold: true, fill: T.ink }),
      c.text(L + 16, y + 36, aw.place, { size: 11.5, family: 'mono', fill: acc.text }),
    );
  });

  // ============ RIGHT CV COLUMN: EDUCATION (NO GRADES!) + ANIMATED COMPETENCIES + 7 CERTS + LANGUAGES ============
  const rx = splitX + 26;
  const rw = R - rx;

  c.add(c.text(rx, 174, 'EDUCATION', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }));

  let edY = 192;
  (cv.education ?? []).forEach((edu, i) => {
    const acc = i === 0 ? A.periwinkle : A.lavender;
    const focusLines = wrap(edu.focus, 50, 2);
    c.add(
      c.rect(rx, edY, rw, 84, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1"`, 10),
      c.rect(rx, edY, 4, 84, acc.main, '', 2),
      c.fitText(rx + 16, edY + 22, edu.degree, rw - 138, { size: 14.5, bold: true, fill: T.ink }),
      c.text(R - 12, edY + 22, edu.period, { size: 11, family: 'mono', fill: acc.text, anchor: 'end' }),
      c.fitText(rx + 16, edY + 42, edu.school, rw - 28, { size: 13, bold: true, fill: acc.text }),
      ...focusLines.map((ln, k) => c.text(rx + 16, edY + 61 + k * 16, ln, { size: 12, fill: T.sub })),
    );
    edY += 94;
  });

  // Animated Pastel Competency Bars (actively grow 0 -> target% in cascading wave!)
  const skTop = edY + 14;
  c.add(c.text(rx, skTop, 'CORE COMPETENCIES', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }));

  let sy = skTop + 26;
  (cv.competencies ?? []).forEach((comp, i) => {
    const acc = A[comp.accent] ?? A.sage;
    const fillW = Math.round((comp.level / 100) * rw);
    c.add(
      c.fitText(rx, sy, comp.name, rw - 44, { size: 13, bold: true, fill: T.ink }),
      c.text(R, sy, `${comp.level}%`, { size: 12, family: 'mono', fill: acc.text, anchor: 'end' }),
      c.rect(rx, sy + 7, rw, 8, T.surfaceAlt, '', 4),
      c.rect(rx, sy + 7, fillW, 8, acc.main, ` class="barGrow" style="animation-delay:${num(i * 0.16)}s"`, 4),
    );
    sy += 36;
  });

  // 7 International Certifications (generously padded pastel chips!)
  const certTop = sy + 14;
  c.add(c.text(rx, certTop, 'CERTIFICATIONS (7)', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }));
  let cx = rx;
  let cy = certTop + 16;
  for (const cert of cv.certifications ?? []) {
    const acc = A[cert.accent] ?? A.periwinkle;
    const issuerShort = cert.issuer.replace('Univ. of ', '').replace('Google for Education', 'Google');
    const label = `${cert.name} · ${issuerShort}`;
    const cw = Math.min(rw, textWidth(label, 11.5, 'sans') + 26);
    if (cx + cw > R + 2) {
      cx = rx;
      cy += 31;
    }
    c.add(
      c.rect(cx, cy, cw, 25, acc.soft, ` stroke="${acc.border}" stroke-width="1"`, 12.5),
      c.fitText(cx + cw / 2, cy + 16.5, label, cw - 14, { size: 11, bold: true, fill: acc.text, anchor: 'middle' }),
    );
    cx += cw + 8;
  }

  // Languages bottom row (cleanly below certs with zero overlap & zero clip!)
  const lgY = 830;
  c.add(
    `<line x1="${rx}" y1="${lgY - 22}" x2="${R}" y2="${lgY - 22}" stroke="${T.borderSoft}" stroke-width="1"/>`,
    c.text(rx, lgY + 4, 'LANGUAGES', { size: 11, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.4' }),
    c.fitText(
      rx + 86,
      lgY + 4,
      (cv.languages ?? []).map((l) => `${l.name} (${l.level.replace('Professional', 'Pro').replace('Conversational', 'Conv.')})`).join(' · '),
      rw - 86,
      { size: 11.8, bold: true, fill: T.ink },
    ),
  );

  return c.finish(`Curriculum Vitae of ${config.fullName} — Open full CV on Google Drive`);
}
