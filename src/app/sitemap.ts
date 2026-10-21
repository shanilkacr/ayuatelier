import type { MetadataRoute } from "next";
import { getCommerce } from "@/lib/commerce";
import { site } from "@/content/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const commerce = getCommerce();
  const [products, collections, pages] = await Promise.all([
    commerce.getProducts(),
    commerce.getCollections(),
    commerce.getPages(),
  ]);

  const entry = (path: string, priority: number) => ({
    url: `${site.url}${path}`,
    priority,
  });

  return [
    entry("/", 1),
    entry("/collections", 0.8),
    entry("/collections/all", 0.9),
    entry("/pages/house", 0.8),
    entry("/pages/made-to-order", 0.8),
    entry("/pages/stockists", 0.6),
    entry("/request", 0.8),
    ...collections.map((c) => entry(`/collections/${c.handle}`, 0.7)),
    ...products.map((p) => entry(`/products/${p.handle}`, 0.7)),
    ...pages.map((p) => entry(`/pages/${p.handle}`, 0.5)),
  ];
}
