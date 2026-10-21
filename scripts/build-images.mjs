import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Lookbook → web imagery.
 *
 *   npm run images -- "/path/to/lookbook"
 *
 * Reads src/content/image-manifest.json (which frame belongs to which piece),
 * writes WebP renditions into public/images, and regenerates
 * src/content/images.json, which the catalogue imports. Nothing else in the
 * app knows where imagery comes from.
 */
const SRC = process.argv[2] || process.env.AYU_LOOKBOOK;
const PUBLIC = path.join(process.cwd(), 'public');
const manifest = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src', 'content', 'image-manifest.json'), 'utf8'),
);

if (!SRC) {
  console.error('Usage: npm run images -- "/path/to/lookbook folder"');
  process.exit(1);
}

// Product frames are shown at most ~800px CSS wide; editorial runs full bleed.
const PRODUCT_WIDTHS = [480, 960, 1600];
// Full-bleed needs the big one; pairs and cards never exceed half the viewport.
const HERO_WIDTHS = [800, 1200, 1800];
const EDITORIAL_WIDTHS = [480, 960, 1600];
const QUALITY = 76;

async function emit(srcFile, outDir, base, widths) {
  // A name with a slash is a path from the project root (images that did not
  // come from the lookbook folder); anything else sits in the lookbook.
  const input = srcFile.includes('/')
    ? path.join(process.cwd(), srcFile)
    : path.join(SRC, srcFile);
  const meta = await sharp(input).metadata();
  fs.mkdirSync(outDir, { recursive: true });

  const written = [];
  for (const w of widths) {
    if (w > meta.width) continue;
    const out = path.join(outDir, `${base}-${w}.webp`);
    await sharp(input)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(out);
    written.push({ width: w, bytes: fs.statSync(out).size });
  }
  return { base, source: srcFile, width: meta.width, height: meta.height, written };
}

(async () => {
  const index = { products: {}, editorial: {} };

  for (const [handle, files] of Object.entries(manifest.products)) {
    index.products[handle] = [];
    for (let i = 0; i < files.length; i++) {
      const r = await emit(files[i], path.join(PUBLIC, 'images', 'products'), `${handle}-${i + 1}`, PRODUCT_WIDTHS);
      index.products[handle].push({
        base: `/images/products/${r.base}`,
        widths: r.written.map((w) => w.width),
        aspect: Number((r.width / r.height).toFixed(4)),
      });
      console.log(r.base, r.written.map((w) => `${w.width}:${Math.round(w.bytes / 1024)}KB`).join(' '));
    }
  }

  for (const [name, file] of Object.entries(manifest.editorial)) {
    const widths = name.startsWith('hero') ? HERO_WIDTHS : EDITORIAL_WIDTHS;
    const r = await emit(file, path.join(PUBLIC, 'images', 'editorial'), name, widths);
    index.editorial[name] = {
      base: `/images/editorial/${r.base}`,
      widths: r.written.map((w) => w.width),
      aspect: Number((r.width / r.height).toFixed(4)),
    };
    console.log(r.base, r.written.map((w) => `${w.width}:${Math.round(w.bytes / 1024)}KB`).join(' '));
  }

  const json = JSON.stringify(index, null, 2);
  fs.writeFileSync(path.join(PUBLIC, 'images', 'index.json'), json);
  fs.writeFileSync(path.join(process.cwd(), 'src', 'content', 'images.json'), json);
  console.log('\nWrote src/content/images.json');
})();
