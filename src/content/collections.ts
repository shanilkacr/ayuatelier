import type { Collection } from "@/lib/commerce/types";
import { editorialImage, products } from "./products";

const seeds: { handle: string; title: string; description: string }[] = [
  {
    handle: "dresses",
    title: "Dresses",
    description: "Cut to measure, in silk, handloom cotton and linen.",
  },
  {
    handle: "separates",
    title: "Separates",
    description: "Shirts, trousers, knits and skirts, made to be worn together or apart.",
  },
  {
    handle: "sets",
    title: "Sets",
    description: "Made as a pair, worn as either half of one.",
  },
  {
    handle: "cotton",
    title: "Cotton & Khadi",
    description: "Handloom, voile and gauze, woven on the island.",
  },
  {
    handle: "silk-linen",
    title: "Silk & Linen",
    description: "Raw silk and washed linen, finished in the studio.",
  },
];

export const collections: Collection[] = seeds.map((seed, i) => ({
  id: `ayu-collection-${i + 1}`,
  handle: seed.handle,
  title: seed.title.toUpperCase(),
  description: seed.description,
  image: editorialImage(
    `collection-${seed.handle}` as "collection-dresses",
    seed.title,
  ),
  productHandles: products
    .filter((p) => p.collectionHandles.includes(seed.handle))
    .map((p) => p.handle),
  seo: {
    title: seed.title,
    description: seed.description,
  },
}));
