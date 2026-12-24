// True-Color Brand Icons Resolver using simple-icons + custom crisp fallbacks
// so EVERY tech tile and language sparkles in its authentic vibrant color!
import * as icons from 'simple-icons';
import { num } from './core.mjs';

const SLUGS = {
  'node.js': 'nodedotjs',
  'next.js': 'nextdotjs',
  'tailwind css': 'tailwindcss',
  'godot engine': 'godotengine',
  'github actions': 'githubactions',
  '.net': 'dotnet',
  'html5': 'html5',
  'css3': 'css',
  'nestjs': 'nestjs',
  'express': 'express',
  'fastapi': 'fastapi',
  'postgresql': 'postgresql',
  'mysql': 'mysql',
  'redis': 'redis',
  'stripe': 'stripe',
  'docker': 'docker',
  'vercel': 'vercel',
  'vite': 'vite',
  'sass': 'sass',
  'figma': 'figma',
  'mui': 'mui',
  'react': 'react',
  'typescript': 'typescript',
  'javascript': 'javascript',
  'python': 'python',
  'git': 'git',
  'github': 'github',
  'linux': 'linux',
  'nginx': 'nginx',
  'kong': 'kong',
  'consul': 'consul',
  'gemini ai': 'googlegemini',
  'anthropic': 'anthropic',
};

export const BRAND_COLORS = {
  'C#': '#A855F7',
  TypeScript: '#3B82F6',
  JavaScript: '#FACC15',
  Java: '#F97316',
  Python: '#38BDF8',
  SQL: '#F59E0B',
  GDScript: '#478CBF',
  HTML5: '#F97316',
  React: '#38BDF8',
  'Next.js': '#E2E8F0',
  'Tailwind CSS': '#22D3EE',
  MUI: '#3B82F6',
  Zustand: '#F59E0B',
  Vite: '#A855F7',
  Sass: '#EC4899',
  Figma: '#F43F5E',
  '.NET': '#8B5CF6',
  NestJS: '#F43F5E',
  'Node.js': '#22C55E',
  Express: '#CBD5E1',
  FastAPI: '#14B8A6',
  Kong: '#0EA5E9',
  Consul: '#EC4899',
  Stripe: '#818CF8',
  'SQL Server': '#EF4444',
  PostgreSQL: '#60A5FA',
  MySQL: '#38BDF8',
  Redis: '#EF4444',
  Docker: '#38BDF8',
  AWS: '#F59E0B',
  Nginx: '#22C55E',
  'Gemini AI': '#60A5FA',
};

export const LANG_VIVID = {
  JavaScript: '#FACC15',
  TypeScript: '#3B82F6',
  HTML: '#F97316',
  GDScript: '#38BDF8',
  'C#': '#A855F7',
  CSS: '#EC4899',
  SCSS: '#F472B6',
  TSQL: '#F59E0B',
  Python: '#22C55E',
  Java: '#EF4444',
  Other: '#14B8A6',
};

const CUSTOM_ICONS = {
  'c#': '<path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/><path d="M14.5 9.2A3.6 3.6 0 1 0 14.5 14.8"/><path d="M15.8 10.6h3.2M15.5 13.4h3.2M16.8 9.2l-.6 5.6M18.6 9.2l-.6 5.6"/>',
  java: '<path d="M8 17c2.5 1 6.5 1 8 0M7 20c3.5 1.2 8.5 1.2 11 0M17 11h1.8a2.2 2.2 0 0 1 0 4.4H17M6 11h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4z"/><path d="M10 4c0 1.8 2 1.8 2 3.5M14 4c0 1.8 2 1.8 2 3.5"/>',
  sql: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
  'sql server': '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
  gdscript: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 10l-2 2 2 2M16 10l2 2-2 2M13 9l-2 6"/>',
  zustand: '<circle cx="12" cy="13" r="6.5"/><circle cx="7.5" cy="7.5" r="2.2"/><circle cx="16.5" cy="7.5" r="2.2"/><circle cx="10" cy="12" r=".9"/><circle cx="14" cy="12" r=".9"/><path d="M10.2 15.2c1 .8 2.6.8 3.6 0"/>',
  aws: '<path d="M6.5 15.5a3.5 3.5 0 0 1-.4-6.97A5.5 5.5 0 0 1 16.8 7a4 4 0 0 1 .7 7.94"/><path d="M5 18.5c4.2 2.2 9.8 2.2 14 0M17 17.4l2.2 1.1-1.3 2"/>',
  linkedin: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-3.5 6-3.5 6 0v4"/>',
  email: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="M3 6.5l9 6.5 9-6.5"/>',
  cv: '<path d="M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"/><path d="M14 2v6h6M8.5 13h7M8.5 17h5M8.5 9.5h3"/>',
  flower: '<circle cx="12" cy="11.5" r="2.2"/><path d="M12 4.2c1.7 0 2.9 1.3 2.9 2.8s-1.2 2.3-2.9 2.3-2.9-.8-2.9-2.3S10.3 4.2 12 4.2zM19.3 11.5c0 1.7-1.3 2.9-2.8 2.9s-2.3-1.2-2.3-2.9.8-2.9 2.3-2.9 2.8 1.2 2.8 2.9zM12 18.8c-1.7 0-2.9-1.3-2.9-2.8s1.2-2.3 2.9-2.3 2.9.8 2.9 2.3-1.2 2.8-2.9 2.8zM4.7 11.5c0-1.7 1.3-2.9 2.8-2.9s2.3 1.2 2.3 2.9-.8 2.9-2.3 2.9-2.8-1.2-2.8-2.9z"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19"/>',
  generic: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
};

export function brandColor(name, isDark = true) {
  const c = BRAND_COLORS[name];
  if (!c) return isDark ? '#38BDF8' : '#0284C7';
  if (!isDark && (c === '#E2E8F0' || c === '#CBD5E1')) return '#1E293B';
  if (!isDark && c === '#FACC15') return '#CA8A04';
  return c;
}

export function logo(name, x, y, size, color) {
  const key = String(name).toLowerCase().trim();
  const open = `<svg x="${num(x)}" y="${num(y)}" width="${num(size)}" height="${num(size)}" viewBox="0 0 24 24"`;

  if (CUSTOM_ICONS[key]) {
    return `${open} fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${CUSTOM_ICONS[key]}</svg>`;
  }

  const slug = SLUGS[key] ?? key.replace(/\+/g, 'plus').replace(/\./g, 'dot').replace(/[^a-z0-9]/g, '');
  const prop = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`;
  const icon = icons[prop];
  if (icon?.path) {
    return `${open} fill="${color}"><path d="${icon.path}"/></svg>`;
  }

  return `${open} fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${CUSTOM_ICONS.generic}</svg>`;
}
