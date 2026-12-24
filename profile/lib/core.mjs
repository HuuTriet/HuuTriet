// V3 Pastel Editorial Gallery Core Engine:
// - Cohesive Kinfolk / Museum Pastel color system (Light Linen + Warm Evening Slate)
// - ZERO harsh neon, ZERO AI-slop glow filters
// - Unified single-file Vietnamese+Latin WOFF2 font subsetting (Spectral, Be Vietnam Pro, JetBrains Mono)
// - Bold, unmistakably smooth, fluid kinetic SVG animations
import { readFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const ROOT = new URL('../../', import.meta.url);

export const PASTEL = {
  light: {
    canvas: '#FAF7F2',
    surface: '#FFFDF9',
    surfaceAlt: '#F4EFE6',
    border: '#E5DDD0',
    borderSoft: '#EFE8DC',
    ink: '#24211E',
    sub: '#6F675E',
    muted: '#9A9086',
    accents: {
      periwinkle: { main: '#6E8EB2', soft: '#EBF1F7', border: '#C7D7E8', text: '#3F5D7D' },
      sage:       { main: '#6F9982', soft: '#ECF4EF', border: '#C4DDD0', text: '#3C6650' },
      apricot:    { main: '#C48466', soft: '#F9EFEA', border: '#E8CFC2', text: '#8C5237' },
      sand:       { main: '#B89B58', soft: '#FAF5E8', border: '#E6D8B8', text: '#7D642B' },
      rose:       { main: '#BE7F8C', soft: '#F8ECEF', border: '#E5C6CD', text: '#854B57' },
      lavender:   { main: '#8B7FB0', soft: '#F1EEF7', border: '#D4CCE6', text: '#574C7A' },
    },
    // Monet pastel contribution ramp (0..4)
    contrib: ['#EFEAE1', '#D6E4DA', '#A4C3B0', '#7B9AB8', '#C98A96'],
  },
  dark: {
    canvas: '#1A191D',
    surface: '#222026',
    surfaceAlt: '#2B2830',
    border: '#393540',
    borderSoft: '#2F2C36',
    ink: '#F2EDE6',
    sub: '#ADA49B',
    muted: '#7E766E',
    accents: {
      periwinkle: { main: '#9AB8D9', soft: '#262F3A', border: '#3E4F63', text: '#B9D1EC' },
      sage:       { main: '#97C0AA', soft: '#25322C', border: '#3B5246', text: '#B7DAC7' },
      apricot:    { main: '#DDA588', soft: '#352924', border: '#574239', text: '#EFC2AA' },
      sand:       { main: '#D9C082', soft: '#332E22', border: '#544A34', text: '#EAD5A1' },
      rose:       { main: '#D9A0AC', soft: '#35262A', border: '#573D44', text: '#EBBDC7' },
      lavender:   { main: '#B4A9D6', soft: '#2C2838', border: '#48405C', text: '#CEC5E8' },
    },
    // Soft evening Monet pastel ramp (0..4)
    contrib: ['#2C2932', '#3A4B44', '#638C78', '#7B9CC0', '#D494A1'],
  },
};

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const num = (n) => Number(Number(n).toFixed(2));
export const fmt = (n) => Number(n ?? 0).toLocaleString('en-US');

export function mix(a, b, t) {
  return (
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
      .toUpperCase()
  );
}

export function random(seed) {
  let s =
    typeof seed === 'number'
      ? seed
      : [...String(seed)].reduce((a, ch) => (Math.imul(31, a) + ch.charCodeAt(0)) | 0, 29);
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function truncate(text, maxChars) {
  const s = String(text ?? '');
  if (s.length <= maxChars) return s;
  return `${s.slice(0, Math.max(2, maxChars - 1)).trimEnd()}…`;
}

export function wrap(value, maxChars, maxLines = 3) {
  const words = String(value ?? '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [''];
  const out = [''];
  for (const w of words) {
    const last = out[out.length - 1];
    if (!last) out[out.length - 1] = w;
    else if (last.length + 1 + w.length <= maxChars) out[out.length - 1] = `${last} ${w}`;
    else out.push(w);
  }
  if (out.length > maxLines) out.splice(maxLines - 1, Infinity, truncate(out[maxLines - 1], maxChars));
  return out;
}

const ADVANCE = { serif: 0.55, sans: 0.53, mono: 0.60 };
export const textWidth = (str, size, family = 'sans') => String(str ?? '').length * size * (ADVANCE[family] ?? 0.54);

// Unified single-file OFL fonts (full Vietnamese + Latin kerning in 1 file)
const FONT_FILES = {
  serif700: 'profile/fonts/Spectral-Bold.ttf',
  serif700i: 'profile/fonts/Spectral-BoldItalic.ttf',
  sans400: 'profile/fonts/BeVietnamPro-Regular.ttf',
  sans700: 'profile/fonts/BeVietnamPro-Bold.ttf',
  mono400: 'node_modules/jetbrains-mono/fonts/webfonts/JetBrainsMono-Regular.woff2',
  mono700: 'node_modules/jetbrains-mono/fonts/webfonts/JetBrainsMono-Bold.woff2',
};
const FONTS = Object.fromEntries(
  await Promise.all(Object.entries(FONT_FILES).map(async ([k, rel]) => [k, await readFile(new URL(rel, ROOT))])),
);

export function createCard(w, h, mode = 'light') {
  const T = PASTEL[mode] ?? PASTEL.light;
  const used = {
    serif700: new Set(),
    serif700i: new Set(),
    sans400: new Set(),
    sans700: new Set(),
    mono400: new Set(),
    mono700: new Set(),
  };

  const c = {
    w,
    h,
    mode,
    T,
    body: [],
    defs: [],
    css: [],
    add(...items) {
      for (const s of items) if (s) c.body.push(s);
    },
    def(...items) {
      for (const s of items) if (s) c.defs.push(s);
    },
    style(...items) {
      for (const s of items) if (s) c.css.push(s);
    },
    rect(x, y, width, height, fill, extra = '', r = 0) {
      return `<rect x="${num(x)}" y="${num(y)}" width="${num(width)}" height="${num(height)}"${r ? ` rx="${num(r)}"` : ''} fill="${fill}"${extra}/>`;
    },
    text(
      x,
      y,
      value,
      {
        size = 16,
        fill = T.ink,
        family = 'sans',
        bold = false,
        italic = false,
        anchor = 'start',
        letterSpacing = '',
        extra = '',
      } = {},
    ) {
      const str = String(value ?? '');
      let fontFam, weight, fstyle = '';
      if (family === 'serif') {
        weight = 700;
        const bucket = italic ? 'serif700i' : 'serif700';
        for (const ch of str) used[bucket].add(ch);
        fontFam = italic ? 'SpecI,Georgia,serif' : 'Spec,Georgia,serif';
        if (italic) fstyle = ' font-style="italic"';
      } else if (family === 'mono') {
        weight = bold ? 700 : 400;
        const bucket = bold ? 'mono700' : 'mono400';
        for (const ch of str) used[bucket].add(ch);
        fontFam = 'JBM,monospace';
      } else {
        weight = bold ? 700 : 400;
        const bucket = bold ? 'sans700' : 'sans400';
        for (const ch of str) used[bucket].add(ch);
        fontFam = 'BeVN,sans-serif';
      }
      const ls = letterSpacing ? ` letter-spacing="${letterSpacing}"` : '';
      return `<text x="${num(x)}" y="${num(y)}" font-family="${fontFam}" font-size="${num(size)}" font-weight="${weight}"${fstyle} fill="${fill}" text-anchor="${anchor}"${ls}${extra}>${esc(str)}</text>`;
    },
    fitText(x, y, value, maxPx, opts = {}) {
      const size = opts.size ?? 16;
      const family = opts.family ?? 'sans';
      const maxChars = Math.max(3, Math.floor(maxPx / (size * (ADVANCE[family] ?? 0.54))));
      return c.text(x, y, truncate(value, maxChars), opts);
    },
    async finish(label) {
      const faces = [];
      const addFace = async (fam, weight, buf, set, style = 'normal') => {
        if (!set.size) return;
        const sub = await subsetFont(buf, [...set].join(''), { targetFormat: 'woff2' });
        faces.push(
          `@font-face{font-family:${fam};font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${sub.toString('base64')}) format('woff2')}`,
        );
      };

      await addFace('Spec', 700, FONTS.serif700, used.serif700);
      await addFace('SpecI', 700, FONTS.serif700i, used.serif700i, 'italic');
      await addFace('BeVN', 400, FONTS.sans400, used.sans400);
      await addFace('BeVN', 700, FONTS.sans700, used.sans700);
      await addFace('JBM', 400, FONTS.mono400, used.mono400);
      await addFace('JBM', 700, FONTS.mono700, used.mono700);

      return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<style>${faces.join('')}
text{font-variant-ligatures:none}
.dotPulse{transform-box:fill-box;transform-origin:center;animation:dotPulse 2s ease-in-out infinite}
@keyframes dotPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.82)}}
.kenPan{transform-box:fill-box;transform-origin:center;animation:kenPan 10s ease-in-out infinite alternate}
@keyframes kenPan{0%{transform:translate(0,0) scale(1.03)}100%{transform:translate(-10px,-6px) scale(1.11)}}
.kenVert{transform-box:fill-box;transform-origin:center;animation:kenVert 10s ease-in-out infinite alternate}
@keyframes kenVert{0%{transform:translateY(4px) scale(1.04)}100%{transform:translateY(-14px) scale(1.11)}}
.kenWave{transform-box:fill-box;transform-origin:center;animation:kenWave 6.5s ease-in-out infinite alternate}
@keyframes kenWave{0%{transform:translate(0,0) rotate(-.7deg) scale(1.05)}100%{transform:translate(-8px,-4px) rotate(.8deg) scale(1.11)}}
${c.css.join('\n')}
</style>
<defs>
<clipPath id="cardClip"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="18"/></clipPath>
${c.defs.join('\n')}
</defs>
<g clip-path="url(#cardClip)">
<rect x="0" y="0" width="${w}" height="${h}" fill="${T.surface}"/>
${c.body.join('\n')}
</g>
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="18" fill="none" stroke="${T.border}" stroke-width="1.5"/>
</svg>
`;
    },
  };
  return c;
}
