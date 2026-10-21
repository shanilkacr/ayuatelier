# AYU

A made-to-order designer label from the south of Sri Lanka, founded by Laura Sardinha. Phase 1 is a static Next.js site on
Vercel; phase 2 moves commerce to Shopify headless without rebuilding the
front end.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 36 prerendered routes
```

## What is where

```
src/
  app/                    routes — URLs mirror Shopify exactly
    page.tsx              home
    collections/          /collections, /collections/<handle>
    products/[handle]/    product page, ends in a request not a cart
    pages/[slug]/         editorial pages (and editor-made pages)
    request/              the made-to-order enquiry
    editor/[slug]/        visual editor, development only
    api/request/          request handler
  components/             Header, Footer, Media, ProductCard, RequestForm …
  content/                phase 1 data: products, collections, pages, site
                          images.json + image-manifest.json drive all imagery
scripts/build-images.mjs  lookbook → WebP renditions
  lib/commerce/           ← the seam. types · static · shopify · index
  puck/                   block library + storage for the visual editor
sanity/schemas/           phase 2 CMS schemas, written to the same shapes
```

## The design

Everything is built from one typographic primitive, `.label`: Helvetica,
11px, uppercase, 0.14em tracking. Body copy is 12px, the only lowercase
voice on the site. Tokens live at the top of `src/app/globals.css`; changing
`--t-label`, `--track` or `--gutter` changes the whole site.

House ratios: product 3:4, editorial 4:5, full bleed 16:9.

## Made to order

There is no cart. A product page ends in **Request this piece**, which opens
`/request?piece=<handle>` — colourway, size or measurements, date needed.
`POST /api/request` validates, drops honeypot submissions, and forwards the
payload to `REQUEST_WEBHOOK_URL` (logging it when unset). The payload is
shaped to become a Shopify draft order in phase 2 without reshaping.

## Imagery

`npm run images -- "/path/to/lookbook"` converts the lookbook to WebP at the
widths the layouts actually use, and rewrites `src/content/images.json`.
Which frame belongs to which piece lives in `src/content/image-manifest.json`.
See `public/images/README.md` for the full pipeline.

## Content editing

Two routes into the same blocks:

- **Editorial pages** — `src/content/pages.ts`, typed, prerendered.
- **Block-built pages** — `/editor/<slug>` in development opens Puck with the
  AYU block library (full-bleed image, centred statement, image + text,
  numbered steps, request CTA, rule). Publish writes
  `src/content/puck/<slug>.json`; commit it and the page prerenders at
  `/pages/<slug>`. Blocks reuse the same primitives as hand-built pages, so
  an editor cannot produce a page that looks off-brand.

In phase 2 the same block JSON moves into the Sanity `page.puck` field and
the editor mounts inside the studio. `sanity/schemas/` is written field for
field against `src/lib/commerce/types.ts`.

## Phase 2: Shopify

Set three environment variables:

```
COMMERCE_PROVIDER=shopify
SHOPIFY_STORE_DOMAIN=ayu.myshopify.com
SHOPIFY_STOREFRONT_TOKEN=…
```

`getCommerce()` then returns the Storefront provider instead of the static
one. No page or component imports a provider directly, so nothing else
changes. Two things to set up in Shopify:

1. **Handles must match.** Product and collection handles in Shopify have to
   equal the handles in `src/content`, or URLs break.
2. **Metafields** in the `ayu` namespace carry what Shopify has no field for:
   `subtitle`, `lead_time`, `price_on_request`, `materials`,
   `details` (JSON: `[{ title, body }]`).

Dawn is the structural reference for the Shopify side (collection/product
URL shape, metafield conventions), not the runtime — the storefront stays
this Next.js app.

## Still to do

- Piece names, prices and copy confirmed by the studio — the seven garments
  are mapped to the real lookbook frames, but their names and prices are
  still placeholders
- Final logo in place of the typeset `AYU` wordmark in `src/components/Header.tsx`
- `REQUEST_WEBHOOK_URL` pointed at wherever requests should land
- `site.url` in `src/content/site.ts` set to the live domain
