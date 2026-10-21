import type {
  Collection,
  CommerceProvider,
  Page,
  Product,
  ProductVariant,
} from "./types";

/**
 * Phase 2: Shopify Storefront API.
 *
 * Nothing in the UI imports this directly — `getCommerce()` picks it up once
 * COMMERCE_PROVIDER=shopify and the two env vars below are set:
 *
 *   SHOPIFY_STORE_DOMAIN=ayu.myshopify.com
 *   SHOPIFY_STOREFRONT_TOKEN=shpat_...
 *
 * The metafields read below are the ones phase 1 invents locally. Create them
 * in Shopify under the `ayu` namespace and the mapping is complete:
 *   ayu.subtitle (single_line_text)
 *   ayu.lead_time (single_line_text)
 *   ayu.price_on_request (boolean)
 *   ayu.materials (list.single_line_text)
 *   ayu.details (json — [{ title, body }])
 */

const API_VERSION = "2025-10";

type ShopifyFetchArgs = { query: string; variables?: Record<string, unknown> };

async function shopifyFetch<T>({ query, variables }: ShopifyFetchArgs): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN;

  if (!domain || !token) {
    throw new Error(
      "Shopify provider selected but SHOPIFY_STORE_DOMAIN / SHOPIFY_STOREFRONT_TOKEN are unset.",
    );
  }

  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error(`Shopify ${res.status}: ${await res.text()}`);

  const json = (await res.json()) as { data: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  return json.data;
}

const PRODUCT_FRAGMENT = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    descriptionHtml
    availableForSale
    tags
    seo { title description }
    featuredImage { url altText width height }
    images(first: 12) { nodes { url altText width height } }
    options { name values: optionValues { name } }
    priceRange { minVariantPrice { amount currencyCode } }
    collections(first: 10) { nodes { handle } }
    variants(first: 100) {
      nodes {
        id
        title
        availableForSale
        price { amount currencyCode }
        selectedOptions { name value }
      }
    }
    subtitle: metafield(namespace: "ayu", key: "subtitle") { value }
    leadTime: metafield(namespace: "ayu", key: "lead_time") { value }
    priceOnRequest: metafield(namespace: "ayu", key: "price_on_request") { value }
    materials: metafield(namespace: "ayu", key: "materials") { value }
    details: metafield(namespace: "ayu", key: "details") { value }
  }
`;

/** Storefront responses are shaped by the query above; normalised below. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawProduct = Record<string, any>;

function parseJsonMetafield<T>(value: string | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function normaliseProduct(node: RawProduct): Product {
  const materials = parseJsonMetafield<string[]>(node.materials?.value, []);
  const details = parseJsonMetafield<{ title: string; body: string }[]>(
    node.details?.value,
    [],
  );
  const amount = Number(node.priceRange?.minVariantPrice?.amount ?? 0);
  const currencyCode = node.priceRange?.minVariantPrice?.currencyCode ?? "USD";

  const variants: ProductVariant[] = (node.variants?.nodes ?? []).map((v: RawProduct) => ({
    id: v.id,
    title: v.title,
    availableForSale: v.availableForSale,
    price: { amount: Number(v.price.amount), currencyCode: v.price.currencyCode },
    selectedOptions: v.selectedOptions,
  }));

  return {
    id: node.id,
    handle: node.handle,
    title: String(node.title).toUpperCase(),
    subtitle: node.subtitle?.value ?? "",
    description: node.description ?? "",
    descriptionHtml: node.descriptionHtml ?? "",
    leadTime: node.leadTime?.value ?? "Made to order",
    priceOnRequest: node.priceOnRequest?.value === "true",
    price: { amount, currencyCode },
    featuredImage: node.featuredImage ?? { url: null, altText: node.title },
    images: node.images?.nodes ?? [],
    options: (node.options ?? []).map((o: RawProduct) => ({
      name: o.name,
      values: (o.values ?? []).map((v: RawProduct) => v.name ?? v),
    })),
    variants,
    details,
    materials,
    madeIn: "Sri Lanka",
    collectionHandles: (node.collections?.nodes ?? []).map((c: RawProduct) => c.handle),
    tags: node.tags ?? [],
    availableForSale: node.availableForSale,
    seo: {
      title: node.seo?.title ?? node.title,
      description: node.seo?.description ?? node.description?.slice(0, 160) ?? "",
    },
  };
}

function normaliseCollection(node: RawProduct): Collection {
  return {
    id: node.id,
    handle: node.handle,
    title: String(node.title).toUpperCase(),
    description: node.description ?? "",
    image: node.image ?? { url: null, altText: node.title },
    productHandles: (node.products?.nodes ?? []).map((p: RawProduct) => p.handle),
    seo: {
      title: node.seo?.title ?? node.title,
      description: node.seo?.description ?? node.description ?? "",
    },
  };
}

export const shopifyProvider: CommerceProvider = {
  async getProducts({ collection, limit = 100 } = {}) {
    if (collection) {
      const data = await shopifyFetch<{ collection: RawProduct | null }>({
        query: /* GraphQL */ `
          ${PRODUCT_FRAGMENT}
          query CollectionProducts($handle: String!, $limit: Int!) {
            collection(handle: $handle) {
              products(first: $limit) { nodes { ...ProductFields } }
            }
          }
        `,
        variables: { handle: collection, limit },
      });
      return (data.collection?.products?.nodes ?? []).map(normaliseProduct);
    }

    const data = await shopifyFetch<{ products: { nodes: RawProduct[] } }>({
      query: /* GraphQL */ `
        ${PRODUCT_FRAGMENT}
        query Products($limit: Int!) {
          products(first: $limit) { nodes { ...ProductFields } }
        }
      `,
      variables: { limit },
    });
    return data.products.nodes.map(normaliseProduct);
  },

  async getProduct(handle) {
    const data = await shopifyFetch<{ product: RawProduct | null }>({
      query: /* GraphQL */ `
        ${PRODUCT_FRAGMENT}
        query Product($handle: String!) {
          product(handle: $handle) { ...ProductFields }
        }
      `,
      variables: { handle },
    });
    return data.product ? normaliseProduct(data.product) : null;
  },

  async getCollections() {
    const data = await shopifyFetch<{ collections: { nodes: RawProduct[] } }>({
      query: /* GraphQL */ `
        query Collections {
          collections(first: 50) {
            nodes {
              id handle title description
              image { url altText width height }
              seo { title description }
              products(first: 100) { nodes { handle } }
            }
          }
        }
      `,
    });
    return data.collections.nodes.map(normaliseCollection);
  },

  async getCollection(handle) {
    const data = await shopifyFetch<{ collection: RawProduct | null }>({
      query: /* GraphQL */ `
        query Collection($handle: String!) {
          collection(handle: $handle) {
            id handle title description
            image { url altText width height }
            seo { title description }
            products(first: 100) { nodes { handle } }
          }
        }
      `,
      variables: { handle },
    });
    return data.collection ? normaliseCollection(data.collection) : null;
  },

  async getPages() {
    const data = await shopifyFetch<{ pages: { nodes: RawProduct[] } }>({
      query: /* GraphQL */ `
        query Pages {
          pages(first: 50) {
            nodes { handle title body bodySummary seo { title description } }
          }
        }
      `,
    });
    return data.pages.nodes.map(toPage);
  },

  async getPage(handle) {
    const data = await shopifyFetch<{ page: RawProduct | null }>({
      query: /* GraphQL */ `
        query Page($handle: String!) {
          page(handle: $handle) {
            handle title body bodySummary seo { title description }
          }
        }
      `,
      variables: { handle },
    });
    return data.page ? toPage(data.page) : null;
  },
};

function toPage(node: RawProduct): Page {
  return {
    handle: node.handle,
    title: node.title,
    bodyHtml: node.body ?? "",
    seo: {
      title: node.seo?.title ?? node.title,
      description: node.seo?.description ?? node.bodySummary ?? "",
    },
  };
}
