# Imagery

Web imagery is generated, not hand-exported. Everything in `products/` and
`editorial/` is built from the original lookbook frames by:

```bash
npm run images -- "/path/to/lookbook folder"
```

That reads [`src/content/image-manifest.json`](../../src/content/image-manifest.json)
— which frame belongs to which piece — writes WebP renditions here, and
regenerates `src/content/images.json`, which the catalogue imports. To change
which photograph a piece uses, edit the manifest and re-run; nothing else
needs touching.

## What it produces

| Use | Widths | Why |
| --- | --- | --- |
| Product frames | 480 / 960 / 1600 | Never shown wider than ~800px CSS, so 1600 covers 2x |
| Editorial & collection cards | 480 / 960 / 1600 | Half-viewport at most |
| Full-bleed hero | 1200 / 1800 / 2400 | Spans the window |

WebP at quality 76, EXIF rotation applied, never upscaled past the source.
`<Media>` emits the full `srcSet` with `sizes`, so the browser picks the
rendition — no image server involved, which keeps a pure static export
correct. In phase 2 the same component takes a Shopify CDN url and requests
the same widths with `?width=`.

## House ratios

Product 2:3 (the native frame, uncropped) · editorial and collection cards
2:3 · full bleed 3:2.
