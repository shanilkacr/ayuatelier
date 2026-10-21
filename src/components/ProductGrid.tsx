import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/commerce/types";

/** Two up on phones, four up on desktop, edge to edge with a hairline gutter. */
export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="copy shell py-24">Nothing is on the loom in this category at present.</p>;
  }

  return (
    <div className="shell-grid grid grid-cols-2 gap-x-2 gap-y-14 md:grid-cols-4 md:gap-y-20">
      {products.map((product, i) => (
        <ProductCard key={product.handle} product={product} priority={i < 4} />
      ))}
    </div>
  );
}
