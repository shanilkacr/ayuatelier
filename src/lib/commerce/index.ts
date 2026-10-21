import type { CommerceProvider } from "./types";
import { staticProvider } from "./static-provider";
import { shopifyProvider } from "./shopify-provider";

/**
 * Single seam between the site and wherever commerce data lives.
 *
 * Phase 1 (static on Vercel):  COMMERCE_PROVIDER unset  → content files.
 * Phase 2 (Shopify headless):  COMMERCE_PROVIDER=shopify → Storefront API.
 *
 * No page or component may import a provider directly.
 */
export function getCommerce(): CommerceProvider {
  return process.env.COMMERCE_PROVIDER === "shopify" ? shopifyProvider : staticProvider;
}

export type * from "./types";
