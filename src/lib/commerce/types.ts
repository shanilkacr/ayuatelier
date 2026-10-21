/**
 * The only shape the UI knows about.
 *
 * Field names deliberately mirror the Shopify Storefront API (handle, title,
 * descriptionHtml, priceRange, variants, options, featuredImage) so the
 * Shopify provider in phase 2 is a near 1:1 mapping with no component edits.
 */

export type Money = {
  amount: number;
  currencyCode: string;
};

export type Image = {
  /**
   * Phase 1: the base path of a converted set, e.g. "/images/products/seru-dress-1",
   * with `widths` listing the WebP renditions on disk.
   * Phase 2: a Shopify CDN url, where widths are requested with ?width=.
   * Null renders a correctly proportioned placeholder.
   */
  url: string | null;
  altText: string;
  /** Rendition widths available for this image, narrowest first. */
  widths?: number[];
  /** width / height of the source frame. */
  aspect?: number;
  width?: number;
  height?: number;
};

export type ProductOption = {
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: { name: string; value: string }[];
};

export type ProductDetail = {
  title: string;
  body: string;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  /** Short line used on cards and in the hero. */
  subtitle: string;
  description: string;
  descriptionHtml: string;
  /** Made-to-order lead time, shown everywhere a price is shown. */
  leadTime: string;
  /** When true the piece is enquiry-only and no figure is published. */
  priceOnRequest: boolean;
  price: Money;
  featuredImage: Image;
  images: Image[];
  options: ProductOption[];
  variants: ProductVariant[];
  details: ProductDetail[];
  materials: string[];
  madeIn: string;
  collectionHandles: string[];
  tags: string[];
  availableForSale: boolean;
  seo: { title: string; description: string };
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: Image;
  productHandles: string[];
  seo: { title: string; description: string };
};

export type Page = {
  handle: string;
  title: string;
  /** Intro sits under the title, in the same quiet register as the rest. */
  intro?: string;
  bodyHtml: string;
  seo: { title: string; description: string };
};

/**
 * Phase 1 is a static provider; phase 2 swaps in the Shopify one.
 * Everything is async today so nothing changes when it becomes a fetch.
 */
export interface CommerceProvider {
  getProducts(opts?: { collection?: string; limit?: number }): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | null>;
  getCollections(): Promise<Collection[]>;
  getCollection(handle: string): Promise<Collection | null>;
  getPages(): Promise<Page[]>;
  getPage(handle: string): Promise<Page | null>;
}
