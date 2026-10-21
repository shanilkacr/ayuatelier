import type { Metadata } from "next";
import { getCommerce } from "@/lib/commerce";
import { ProductGrid } from "@/components/ProductGrid";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = {
  title: "Wardrobe",
  description: "Every piece AYU makes, each one cut to order in the south of Sri Lanka.",
};

/** The shop: everything currently on the loom, in one grid. */
export default async function WardrobePage() {
  const products = await getCommerce().getProducts();

  return (
    <div className="py-16 md:py-20">
      <PageHeading title="Wardrobe" meta={`${products.length} pieces`} />
      <div className="mt-16 md:mt-20">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
