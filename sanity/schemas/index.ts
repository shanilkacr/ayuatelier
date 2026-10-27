/**
 * Sanity schemas for AYU (phase 2).
 *
 * These are written against the exact shapes in src/lib/commerce/types.ts, so
 * a Sanity-backed provider is a field-for-field mapping with no UI changes.
 *
 * To stand the studio up:
 *   npm create sanity@latest -- --template clean --project <id> --dataset production
 *   copy this folder in, then point schema.types at `schemaTypes` below.
 *
 * Division of labour once Shopify is live:
 *   Shopify  — products, variants, prices, inventory, orders, checkout
 *   Sanity   — editorial pages, block-built pages (the `puck` field), imagery,
 *              per-product storytelling keyed by Shopify handle
 */
import { product } from "./product";
import { collection } from "./collection";
import { page } from "./page";
import { siteSettings } from "./siteSettings";
import { puckPage } from "./puckPage";

export const schemaTypes = [product, collection, page, siteSettings, puckPage];
