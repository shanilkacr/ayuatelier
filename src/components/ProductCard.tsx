import Link from "next/link";
import { Media } from "./Media";
import { Price } from "./Price";
import type { Product } from "@/lib/commerce/types";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  // The second frame sits under the first and is revealed on hover.
  const hoverImage = product.images[1];

  return (
    <article data-reveal>
      <Link href={`/products/${product.handle}`} className="group block">
        <div className="relative">
          {hoverImage && (
            <div className="absolute inset-0">
              <Media
                image={hoverImage}
                ratio={2 / 3}
                sizes="(max-width: 768px) 50vw, 25vw"
                caption={product.title}
              />
            </div>
          )}

          <Media
            image={product.featuredImage}
            ratio={2 / 3}
            priority={priority}
            sizes="(max-width: 768px) 50vw, 25vw"
            caption={product.title}
            className={
              hoverImage
                ? "relative transition-opacity duration-500 ease-out group-hover:opacity-0"
                : ""
            }
          />
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-6">
          <h3 className="label">{product.title}</h3>
          <Price product={product} className="shrink-0" />
        </div>
      </Link>
    </article>
  );
}
