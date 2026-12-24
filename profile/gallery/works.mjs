// Stack, Selected Works & Closing Banner (Pastel Editorial + Unmistakable Fluid Motion):
// 1. Technical Stack (32 technologies cascading smoothly in diagonal flip/lift wave)
// 2. Selected Works (6 clean pastel exhibition cards, each with its own live animated vector visual)
// 3. Footer — Real Caspar David Friedrich "Wanderer above the Sea of Fog" (1818) + Animated Progress Bar
import { createCard, num, textWidth, wrap } from '../lib/core.mjs';
import { logo } from '../lib/icons.mjs';

// 1. TECHNICAL STACK (4 x 8 CLEAN PASTEL MATRIX WITH VISIBLE DIAGONAL FLIP WAVE!)
export function stackCard(mode, { config }) {
  const groups = config.stackGroups ?? [];
  const rowH = 114;
  const H = 82 + groups.length * rowH;
  const c = createCard(1280, H, mode);
  const T = c.T;
  const A = T.accents;

  c.style(
    `.tFlip{animation:tflip 9s cubic-bezier(.35,0,.2,1) infinite;transform-box:fill-box;transform-origin:center}`,
    `@keyframes tflip{0%{opacity:0;transform:scaleY(0)}7%{opacity:1;transform:scaleY(1.06)}11%,84%{opacity:1;transform:scaleY(1)}92%,100%{opacity:0;transform:scaleY(0)}}`,
  );

  c.add(
    c.text(32, 42, 'TECHNICAL STACK · 32 TOOLS', { size: 11.5, bold: true, family: 'mono', fill: T.muted, letterSpacing: '1.6' }),
    c.text(1248, 42, 'Languages · Frontend · Backend · Data & Cloud', { size: 12.5, fill: T.sub, anchor: 'end' }),
  );

  groups.forEach((group, gIdx) => {
    const baseY = 66 + gIdx * rowH;
    const acc = A[group.accent] ?? A.periwinkle;

    c.add(
      c.rect(32, baseY + 2, 8, 16, acc.main, '', 2.5),
      c.text(48, baseY + 15, group.label.toUpperCase(), { size: 11.5, bold: true, family: 'mono', fill: acc.text, letterSpacing: '1.4' }),
      `<line x1="252" y1="${baseY + 10}" x2="1248" y2="${baseY + 10}" stroke="${T.borderSoft}" stroke-width="1"/>`,
    );

    const tileW = 141;
    const tileH = 74;
    const gap = 12;

    (group.tools ?? []).slice(0, 8).forEach((name, tIdx) => {
      const x = 32 + tIdx * (tileW + gap);
      const y = baseY + 24;
      const delay = num(gIdx * 0.25 + tIdx * 0.085);

      c.add(
        `<g class="tFlip" style="animation-delay:${delay}s">`,
        c.rect(x, y, tileW, tileH, acc.soft, ` stroke="${acc.border}" stroke-width="1"`, 12),
        logo(name, x + (tileW - 28) / 2, y + 12, 28, acc.text),
        c.fitText(x + tileW / 2, y + 60, name, tileW - 14, {
          size: name.length > 10 ? 12 : 13,
          bold: true,
          fill: T.ink,
          anchor: 'middle',
        }),
        `</g>`,
      );
    });
  });

  return c.finish('Technical Stack — 32 Technologies');
}

// Minimalist, tasteful, unmistakably moving vector illustrations for each of the 6 projects!
function projectVisual(id, acc, T) {
  if (id === 'intermol' || id === 'lifetrack') {
    // Live ECG Heartbeat Wave + pulsing vital monitor node racing continuously every 2.2s!
    return {
      css: `.ecgLine{stroke-dasharray:210;animation:ecg 2.2s linear infinite}@keyframes ecg{0%{stroke-dashoffset:210}60%{stroke-dashoffset:0}100%{stroke-dashoffset:-210}}`,
      svg:
        `<path d="M402 52 L442 52 L452 34 L464 72 L476 22 L488 64 L498 52 L592 52" fill="none" stroke="${acc.border}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M402 52 L442 52 L452 34 L464 72 L476 22 L488 64 L498 52 L592 52" fill="none" stroke="${acc.main}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="ecgLine"/>` +
        `<circle cx="592" cy="52" r="4.5" fill="${acc.main}" class="dotPulse"/>`,
    };
  }
  if (id === 'defluers') {
    // Delicate botanical blossom gently blooming & swaying with drifting petal motes!
    return {
      css:
        `.bloom{transform-box:fill-box;transform-origin:center;animation:blm 5.5s ease-in-out infinite}` +
        `@keyframes blm{0%,100%{transform:scale(.94) rotate(-6deg)}50%{transform:scale(1.06) rotate(8deg)}}` +
        `.pFloat{transform-box:fill-box;transform-origin:center;animation:pfl 4.6s ease-in-out infinite}` +
        `@keyframes pfl{0%{transform:translate(0,6px) rotate(0deg);opacity:0}25%{opacity:.85}80%{opacity:.7}100%{transform:translate(22px,-22px) rotate(45deg);opacity:0}}`,
      svg:
        `<path d="M518 86 Q516 68 522 52" fill="none" stroke="${T.accents.sage.main}" stroke-width="2" stroke-linecap="round"/>` +
        `<path d="M518 76 Q504 70 499 63 Q510 64 518 72 Z" fill="${T.accents.sage.soft}" stroke="${T.accents.sage.main}" stroke-width="1.2"/>` +
        `<path d="M519 72 Q534 66 539 59 Q528 60 519 68 Z" fill="${T.accents.sage.soft}" stroke="${T.accents.sage.main}" stroke-width="1.2"/>` +
        `<g class="bloom">` +
        `<ellipse cx="522" cy="31" rx="8" ry="13" fill="${acc.soft}" stroke="${acc.main}" stroke-width="1.4"/>` +
        `<ellipse cx="522" cy="31" rx="8" ry="13" fill="${acc.soft}" stroke="${acc.main}" stroke-width="1.4" transform="rotate(72 522 46)"/>` +
        `<ellipse cx="522" cy="31" rx="8" ry="13" fill="${acc.soft}" stroke="${acc.main}" stroke-width="1.4" transform="rotate(144 522 46)"/>` +
        `<ellipse cx="522" cy="31" rx="8" ry="13" fill="${acc.soft}" stroke="${acc.main}" stroke-width="1.4" transform="rotate(216 522 46)"/>` +
        `<ellipse cx="522" cy="31" rx="8" ry="13" fill="${acc.soft}" stroke="${acc.main}" stroke-width="1.4" transform="rotate(288 522 46)"/>` +
        `<circle cx="522" cy="46" r="5.5" fill="${T.accents.sand.main}"/>` +
        `</g>` +
        `<ellipse cx="554" cy="42" rx="4.5" ry="2.5" fill="${acc.main}" class="pFloat"/>` +
        `<ellipse cx="486" cy="46" rx="4" ry="2.2" fill="${acc.border}" class="pFloat" style="animation-delay:2.1s"/>`,
    };
  }
  if (id === 'crypto') {
    // Actively drawing financial trendline + softly breathing candlestick bars!
    return {
      css: `.trLine{stroke-dasharray:200;animation:trl 3.8s ease-in-out infinite}@keyframes trl{0%{stroke-dashoffset:200}60%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:200}}`,
      svg:
        [
          [420, 52, 20], [442, 42, 26], [464, 48, 18], [486, 34, 28],
          [508, 28, 26], [530, 22, 30], [552, 30, 18], [574, 18, 32],
        ]
          .map(
            ([x, y, h], idx) =>
              `<rect x="${x}" y="${y}" width="10" height="${h}" rx="3" fill="${idx % 3 === 2 ? T.accents.rose.main : acc.main}" opacity=".55"/>`,
          )
          .join('') +
        `<path d="M416 68 Q470 54 510 38 T590 18" fill="none" stroke="${acc.text}" stroke-width="2.6" stroke-linecap="round" class="trLine"/>`,
    };
  }
  if (id === 'handbook') {
    // Two layered editorial wireframe sheets gliding smoothly in parallax!
    return {
      css: `.uiA{animation:uia 4s ease-in-out infinite}.uiB{animation:uib 4s ease-in-out infinite}@keyframes uia{0%,100%{transform:translate(0,0)}50%{transform:translate(-5px,-4px)}}@keyframes uib{0%,100%{transform:translate(0,0)}50%{transform:translate(5px,4px)}}`,
      svg:
        `<g class="uiA"><rect x="444" y="20" width="114" height="58" rx="9" fill="${acc.soft}" stroke="${acc.border}" stroke-width="1.3"/></g>` +
        `<g class="uiB"><rect x="466" y="32" width="114" height="58" rx="9" fill="${T.surface}" stroke="${acc.main}" stroke-width="1.4"/>` +
        `<rect x="478" y="44" width="42" height="7" rx="3.5" fill="${acc.main}"/><rect x="478" y="58" width="84" height="5" rx="2.5" fill="${T.border}"/><rect x="478" y="69" width="60" height="5" rx="2.5" fill="${T.border}"/></g>`,
    };
  }
  if (id === 'badminton') {
    // Minimalist shuttlecock soaring back & forth along parabolic arc over court net!
    return {
      css: ``,
      svg:
        `<path d="M412 72 Q498 14 584 70" fill="none" stroke="${acc.border}" stroke-width="1.8" stroke-dasharray="5 5"/>` +
        `<line x1="498" y1="50" x2="498" y2="86" stroke="${T.muted}" stroke-width="1.8"/>` +
        `<g transform="translate(498 42)"><g>` +
        `<circle cx="0" cy="0" r="5.5" fill="${acc.main}"/>` +
        `<polygon points="-4,0 -14,-6 -14,6" fill="${acc.text}" opacity=".85"/>` +
        `<animateMotion dur="2.1s" repeatCount="indefinite" rotate="auto" path="M-86 30 Q0 -28 86 28"/>` +
        `</g></g>`,
    };
  }
  // edtech / AI neural flow
  return {
    css: `.synapse{stroke-dasharray:14 10;animation:syn 2s linear infinite}@keyframes syn{from{stroke-dashoffset:0}to{stroke-dashoffset:-48}}`,
    svg:
      `<path d="M438 34 L498 56 L562 28 M498 56 L548 76 M438 34 L466 78" fill="none" stroke="${acc.main}" stroke-width="1.8" class="synapse"/>` +
      `<circle cx="438" cy="34" r="4.5" fill="${acc.main}"/><circle cx="498" cy="56" r="6" fill="${acc.text}" class="dotPulse" style="transform-box:fill-box;transform-origin:center"/><circle cx="562" cy="28" r="4.5" fill="${acc.main}"/><circle cx="548" cy="76" r="4" fill="${acc.border}"/><circle cx="466" cy="78" r="4" fill="${acc.border}"/>`,
  };
}

// 2. SELECTED WORKS PROJECT CARD (630 x 272)
export function projectCard(mode, p) {
  const c = createCard(630, 272, mode);
  const T = c.T;
  const acc = T.accents[p.accent] ?? T.accents.periwinkle;
  const vis = projectVisual(p.id, acc, T);
  if (vis.css) c.style(vis.css);

  const isLive = /live|founder/i.test(p.status);
  const stW = textWidth(p.status, 11, 'mono') + (isLive ? 30 : 20);

  c.add(
    // Soft pastel top border accent
    c.rect(0, 0, 630, 4, acc.main),
    vis.svg,
    // Status pill
    c.rect(26, 22, stW, 22, acc.soft, ` stroke="${acc.border}" stroke-width="1"`, 11),
    isLive ? `<circle cx="37" cy="33" r="3.6" fill="${T.accents.sage.main}" class="dotPulse" style="transform-box:fill-box;transform-origin:center"/>` : '',
    c.text(isLive ? 46 : 36, 37, p.status, { size: 11, bold: true, family: 'mono', fill: acc.text }),
    // Title & Role
    c.fitText(26, 74, p.name, 360, { size: 24, family: 'serif', fill: T.ink }),
    c.fitText(26, 97, p.role, 360, { size: 12.5, bold: true, family: 'mono', fill: acc.text }),
  );

  // Description
  wrap(p.description, 58, 3).forEach((ln, i) => {
    c.add(c.text(26, 128 + i * 22, ln, { size: 14, fill: T.sub }));
  });

  // Soft pastel tech tags
  let tx = 26;
  (p.tags ?? []).slice(0, 4).forEach((tag) => {
    const tw = textWidth(tag, 11.5, 'mono') + 18;
    if (tx + tw > 604) return;
    c.add(
      c.rect(tx, 198, tw, 24, T.surfaceAlt, ` stroke="${T.border}" stroke-width="1"`, 7),
      c.text(tx + tw / 2, 214, tag, { size: 11.5, bold: true, family: 'mono', fill: T.ink, anchor: 'middle' }),
    );
    tx += tw + 8;
  });

  // Bottom bar
  c.add(
    `<line x1="26" y1="236" x2="604" y2="236" stroke="${T.borderSoft}" stroke-width="1"/>`,
    `<circle cx="33" cy="254" r="4.8" fill="${acc.main}"/>`,
    c.text(46, 258, p.language, { size: 13.5, bold: true, fill: T.ink }),
    c.text(604, 258, p.liveUrl ? (p.url === p.liveUrl ? 'Visit live website ↗' : 'Live demo & repo ↗') : 'View repository ↗', {
      size: 12.5,
      bold: true,
      family: 'mono',
      fill: acc.text,
      anchor: 'end',
    }),
  );

  return c.finish(`${p.name} (${p.role}): ${p.description}`);
}

// 3. CLOSING BANNER × CASPAR DAVID FRIEDRICH "WANDERER ABOVE THE SEA OF FOG" (1818)
export function footerCard(mode, { config, paintings }) {
  const c = createCard(1280, 174, mode);
  const T = c.T;
  const A = T.accents;

  c.def(`<clipPath id="fogClip"><rect x="24" y="22" width="268" height="130" rx="12"/></clipPath>`);
  c.style(
    `.barStep{animation:bst 7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}`,
    `@keyframes bst{0%{opacity:0;transform:scale(.2)}10%,84%{opacity:1;transform:scale(1)}94%,100%{opacity:0;transform:scale(.2)}}`,
  );

  // Left: REAL Caspar David Friedrich misty painting gently drifting!
  c.add(
    `<g clip-path="url(#fogClip)">`,
    paintings.wanderer
      ? `<image class="kenPan" x="18" y="16" width="292" height="150" href="${paintings.wanderer}" preserveAspectRatio="xMidYMin slice"/>`
      : c.rect(24, 22, 268, 130, A.periwinkle.soft),
    `</g>`,
    `<rect x="24" y="22" width="268" height="130" rx="12" fill="none" stroke="${T.border}" stroke-width="1"/>`,
  );

  const rx = 324;
  c.add(
    c.text(rx, 50, `${config.fullName}  ·  ${config.location}`, { size: 22, family: 'serif', fill: T.ink }),
    c.text(rx, 74, 'nhuutriet04@gmail.com  ·  de-fluers.vercel.app  ·  linkedin.com/in/huutrietse  ·  CV on Google Drive', {
      size: 13,
      family: 'mono',
      fill: T.sub,
    }),
  );

  // 46 animated pastel blocks smoothly sweeping left-to-right!
  const ramp = [A.periwinkle.main, A.sage.main, A.sand.main, A.apricot.main, A.rose.main, A.lavender.main];
  const count = 46;
  const pitch = 19.8;
  for (let i = 0; i < count; i++) {
    const x = rx + i * pitch;
    const col = ramp[Math.floor((i / count) * ramp.length)];
    c.add(c.rect(x, 94, 15, 22, T.surfaceAlt, '', 3.5));
    c.add(c.rect(x, 94, 15, 22, col, ` class="barStep" style="animation-delay:${num(i * 0.065)}s"`, 3.5));
  }

  c.add(
    c.text(rx, 144, 'Caspar David Friedrich · Wanderer above the Sea of Fog, 1818', {
      size: 11.5,
      family: 'serif',
      italic: true,
      fill: T.muted,
    }),
    c.text(1248, 144, 'Stats synced daily via GitHub Actions', {
      size: 11.5,
      family: 'mono',
      fill: T.muted,
      anchor: 'end',
    }),
  );

  return c.finish(`${config.fullName} — ${config.location}`);
}
