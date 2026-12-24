// Pastel Editorial Gallery Preview Studio (defaults to Daylight Linen Light Mode!)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const PORT = Number(process.env.PORT ?? 4173);

const MIME = {
  '.svg': 'image/svg+xml; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

function renderPage(readmeHtml, mode = 'light', cvUrl = '') {
  const isDark = mode === 'dark';
  const bg = isDark ? '#141317' : '#F4EFE6';
  const cardBg = isDark ? '#1A191D' : '#FAF7F2';
  const border = isDark ? '#322F3A' : '#E3DACB';
  const fg = isDark ? '#F2EDE6' : '#24211E';
  const sub = isDark ? '#A39A91' : '#746B62';
  const barBg = isDark ? 'rgba(26,25,29,0.92)' : 'rgba(250,247,242,0.94)';

  const processed = readmeHtml.replace(
    /<picture><source media="\(prefers-color-scheme: dark\)" srcset="([^"]+)"><source media="\(prefers-color-scheme: light\)" srcset="([^"]+)"><img src="([^"]+)" width="([^"]+)" alt="([^"]*)"><\/picture>/g,
    (_, darkSrc, lightSrc, _fallback, width, alt) => {
      const chosen = isDark ? darkSrc : lightSrc;
      return `<img src="/${chosen}?t=${Date.now()}" width="${width}" alt="${alt}" style="display:inline-block;vertical-align:top;">`;
    },
  );

  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Nguyễn Hữu Triết · GitHub Profile Preview</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; background: ${bg}; color: ${fg}; }
  .toolbar { position: sticky; top: 0; z-index: 50; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 24px; background: ${barBg}; border-bottom: 1px solid ${border}; backdrop-filter: blur(10px); }
  .brand { font-weight: 600; font-size: 14px; letter-spacing: .2px; }
  .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .btn { cursor: pointer; border: 1px solid ${border}; background: ${cardBg}; color: ${fg}; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; text-decoration: none; }
  .btn:hover { opacity: .85; }
  .btn.active { border-color: #C48466; color: ${isDark ? '#DDA588' : '#8C5237'}; }
  .wrap { max-width: 944px; margin: 28px auto 80px; padding: 24px; border: 1px solid ${border}; border-radius: 16px; background: ${cardBg}; }
  .meta { font-size: 12px; color: ${sub}; margin-bottom: 16px; display: flex; justify-content: space-between; }
  .readme p { margin: 0 0 14px; line-height: 0; }
  .readme img { max-width: 100%; height: auto; border-radius: 12px; }
</style>
</head>
<body>
  <div class="toolbar">
    <div class="brand">Nguyễn Hữu Triết · GitHub Profile Preview (896px)</div>
    <div class="controls">
      <a class="btn ${!isDark ? 'active' : ''}" href="/?mode=light">Light Pastel</a>
      <a class="btn ${isDark ? 'active' : ''}" href="/?mode=dark">Evening Dark</a>
      <button class="btn" onclick="location.reload()">Replay Animations</button>
      ${cvUrl ? `<a class="btn" href="${cvUrl}" target="_blank" rel="noopener">Google Drive CV ↗</a>` : ''}
    </div>
  </div>
  <div class="wrap">
    <div class="meta">
      <span>github.com/HuuTriet · Mode: <b>${isDark ? 'Evening Dark' : 'Light Pastel'}</b></span>
      <span>Exact GitHub README Width</span>
    </div>
    <div class="readme">${processed}</div>
  </div>
</body>
</html>`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const mode = url.searchParams.get('mode') === 'dark' ? 'dark' : 'light';
    const readme = await readFile(join(ROOT, 'README.md'), 'utf8');
    const cfg = JSON.parse(await readFile(join(ROOT, 'profile/config.json'), 'utf8'));
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    return res.end(renderPage(readme, mode, cfg.cvDriveUrl));
  }
  const target = resolve(ROOT, url.pathname.replace(/^\/+/, ''));
  if (!target.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  try {
    const buf = await readFile(target);
    res.writeHead(200, {
      'content-type': MIME[extname(target)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    res.end(buf);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`HuuTriet Pastel Preview Studio running at http://localhost:${PORT}`);
});
