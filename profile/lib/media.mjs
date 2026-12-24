// Media processor for Real Museum Masterpieces & Editorial Portrait (D:\cv\triet.jpg):
// - Pastel-grades real public-domain paintings into crisp, lightweight Data URIs
// - Processes triet.jpg into a warm Kinfolk-editorial portrait (softly harmonizing the bright
//   orange polo into warm muted terracotta against a soft warm-linen backdrop so ZERO colors clash!)
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = new URL('../../', import.meta.url);

async function exists(url) {
  try {
    await access(url);
    return true;
  } catch {
    return false;
  }
}

// Crop, softly pastel-grade, and compress a real public-domain painting to inline JPEG Data URI
export async function loadPainting(filename, { width = 560, height = 420, position = 'centre', pastel = true } = {}) {
  const url = new URL(`profile/paintings/${filename}`, ROOT);
  if (!(await exists(url))) return null;

  let img = sharp(fileURLToPath(url)).resize(width, height, { fit: 'cover', position });
  if (pastel) {
    // Gentle editorial film-pastel lift: slightly softer contrast & refined saturation
    img = img.modulate({ saturation: 0.78, brightness: 1.05 }).linear(0.92, 10);
  }
  const buf = await img.jpeg({ quality: 76, mozjpeg: true }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

// Editorial Portrait from D:\cv\triet.jpg:
// Softens the pure-white backdrop into warm linen cream (#F4EFE6) and subtly harmonizes
// the bright orange collar into warm editorial terracotta-apricot while keeping face 100% natural!
export async function loadEditorialPortrait(photoFile = 'profile/avatar.jpg', mode = 'light') {
  const url = new URL(photoFile, ROOT);
  if (!(await exists(url))) return null;

  const W = 280;
  const H = 330;
  const srcPath = fileURLToPath(url);
  const meta = await sharp(srcPath).metadata();

  // Closer editorial head-and-shoulders crop (more face, less bright shirt)
  const cropW = Math.round(meta.width * 0.84);
  const cropH = Math.round(cropW * (H / W));
  const left = Math.round((meta.width - cropW) / 2);
  const top = Math.round(meta.height * 0.04);

  const { data: rgb } = await sharp(srcPath)
    .extract({ left, top, width: cropW, height: Math.min(cropH, meta.height - top) })
    .resize(W, H, { fit: 'cover', position: 'top' })
    .sharpen({ sigma: 0.9 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Flood-fill studio white backdrop
  const isBg = new Uint8Array(W * H);
  const stack = [];
  const isWhite = (idx) => {
    const r = rgb[idx * 3], g = rgb[idx * 3 + 1], b = rgb[idx * 3 + 2];
    return Math.min(r, g, b) > 218 && Math.max(r, g, b) - Math.min(r, g, b) < 26;
  };
  const visit = (idx) => {
    if (!isBg[idx] && isWhite(idx)) {
      isBg[idx] = 1;
      stack.push(idx);
    }
  };
  for (let x = 0; x < W; x++) visit(x);
  for (let y = 0; y < H; y++) {
    visit(y * W);
    visit(y * W + (W - 1));
  }
  while (stack.length) {
    const idx = stack.pop();
    const x = idx % W;
    const y = (idx - x) / W;
    if (x > 0) visit(idx - 1);
    if (x < W - 1) visit(idx + 1);
    if (y > 0) visit(idx - W);
    if (y < H - 1) visit(idx + W);
  }

  // Editorial warm linen/slate studio backdrop gradient behind portrait
  const bgTop = mode === 'dark' ? [48, 46, 56] : [242, 236, 226];
  const bgBot = mode === 'dark' ? [34, 32, 40] : [230, 221, 208];

  const out = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    const t = y / H;
    const br = Math.round(bgTop[0] * (1 - t) + bgBot[0] * t);
    const bg = Math.round(bgTop[1] * (1 - t) + bgBot[1] * t);
    const bb = Math.round(bgTop[2] * (1 - t) + bgBot[2] * t);

    for (let x = 0; x < W; x++) {
      const idx = y * W + x;
      let r = rgb[idx * 3];
      let g = rgb[idx * 3 + 1];
      let b = rgb[idx * 3 + 2];

      if (isBg[idx]) {
        r = br; g = bg; b = bb;
      } else {
        // Soft anti-alias edge blend against editorial backdrop
        let bgN = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < W && ny >= 0 && ny < H && isBg[ny * W + nx]) bgN++;
          }
        }
        // Tastefully desaturate only ultra-saturated orange shirt pixels (lower third, R>>B, high sat)
        // into refined pastel terracotta-apricot so it harmonizes effortlessly with the pastel gallery!
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (y > H * 0.62 && r > 180 && r - b > 95 && sat > 105) {
          const avg = 0.35 * r + 0.45 * g + 0.2 * b;
          r = Math.round(r * 0.58 + avg * 0.42 + 12);
          g = Math.round(g * 0.62 + avg * 0.38 + 6);
          b = Math.round(b * 0.55 + avg * 0.45 + 18);
        }
        if (bgN > 0) {
          const alpha = Math.min(0.65, bgN * 0.12);
          r = Math.round(r * (1 - alpha) + br * alpha);
          g = Math.round(g * (1 - alpha) + bg * alpha);
          b = Math.round(b * (1 - alpha) + bb * alpha);
        }
      }

      out[idx * 3] = Math.min(255, Math.max(0, r));
      out[idx * 3 + 1] = Math.min(255, Math.max(0, g));
      out[idx * 3 + 2] = Math.min(255, Math.max(0, b));
    }
  }

  const jpgBuf = await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();

  return `data:image/jpeg;base64,${jpgBuf.toString('base64')}`;
}
