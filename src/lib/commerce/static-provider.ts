import type { CommerceProvider } from "./types";
import { products } from "@/content/products";
import { collections } from "@/content/collections";
import { pages } from "@/content/pages";

/** Phase 1: everything comes from typed content files, prerendered at build. */
export const staticProvider: CommerceProvider = {
  async getProducts({ collection, limit } = {}) {
    let list = products;
    if (collection) {
      list = list.filter((p) => p.collectionHandles.includes(collection));
    }
    return typeof limit === "number" ? list.slice(0, limit) : list;
  },

  async getProduct(handle) {
    return products.find((p) => p.handle === handle) ?? null;
  },

  async getCollections() {
    return collections;
  },

  async getCollection(handle) {
    return collections.find((c) => c.handle === handle) ?? null;
  },

  async getPages() {
    return pages;
  },

  async getPage(handle) {
    return pages.find((p) => p.handle === handle) ?? null;
  },
};
