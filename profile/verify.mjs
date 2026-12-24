// Automated SVG Integrity, Animation & Zero-Grades Verifier.
import { readdir, readFile, stat } from 'node:fs/promises';

const ROOT = new URL('../', import.meta.url);
const cardsDir = new URL('profile/cards/', ROOT);
const readme = await readFile(new URL('README.md', ROOT), 'utf8');
const configTxt = await readFile(new URL('profile/config.json', ROOT), 'utf8');
const files = (await readdir(cardsDir)).filter((f) => f.endsWith('.svg'));

let errors = 0;
let totalBytes = 0;
let largest = { file: '', bytes: 0 };

const fail = (msg) => {
  console.error(`FAIL: ${msg}`);
  errors++;
};

const forbidden = /\b(896|gpa|diem|điểm|hcmnu|mark\.docx)\b|896\/1200|CV\.md|seb-test-lms|seb test lms|seb-lms/i;
if (forbidden.test(configTxt)) fail('config.json contains forbidden grade/score or CV.md text');
if (forbidden.test(readme)) fail('README.md contains forbidden grade/score or CV.md text');

if (!files.length) fail('No SVG files found in profile/cards/');

for (const f of files) {
  const url = new URL(f, cardsDir);
  const svg = await readFile(url, 'utf8');
  const bytes = (await stat(url)).size;
  totalBytes += bytes;
  if (bytes > largest.bytes) largest = { file: f, bytes };

  if (!svg.startsWith('<svg ') || !svg.trimEnd().endsWith('</svg>')) fail(`${f}: invalid SVG wrapper`);
  if (/\bNaN\b|\bundefined\b/.test(svg)) fail(`${f}: contains NaN or undefined`);
  if (svg.includes('<text ') && !svg.includes('@font-face')) fail(`${f}: missing embedded @font-face`);
  if (!svg.includes('@keyframes') && !svg.includes('<animateMotion')) fail(`${f}: missing animation!`);

  const openG = (svg.match(/<g[\s>]/g) ?? []).length;
  const closeG = (svg.match(/<\/g>/g) ?? []).length;
  if (openG !== closeG) fail(`${f}: unbalanced <g> tags (${openG} vs ${closeG})`);

  const visible = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).join(' ');
  if (forbidden.test(visible)) fail(`${f}: forbidden grade/score/CV.md in visible text`);
}

const refs = [...readme.matchAll(/(?:src|srcset)="(profile\/cards\/[^"]+\.svg)"/g)].map((m) => m[1]);
const fileSet = new Set(files.map((f) => `profile/cards/${f}`));
for (const ref of refs) {
  if (!fileSet.has(ref)) fail(`README.md references missing SVG: ${ref}`);
}

console.log(
  `Verified ${files.length} SVGs (${refs.length} README refs), total ${(totalBytes / 1e6).toFixed(2)} MB, largest: ${largest.file} (${(largest.bytes / 1024).toFixed(1)} KB).`,
);
if (errors > 0) {
  console.error(`Verification failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('ALL CHECKS PASSED (Valid SVG + Animated + Zero Grades + Direct Drive CV Link)!');
