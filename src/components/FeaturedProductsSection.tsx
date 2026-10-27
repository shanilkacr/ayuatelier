import { getCommerce } from "@/lib/commerce";
import { ProductGrid } from "./ProductGrid";
import { SectionHeading } from "./SectionHeading";
import { homeFeaturedDefaults } from "@/content/pageDefaults";

export async function FeaturedProductsSection({
  title = homeFeaturedDefaults.title,
  href = homeFeaturedDefaults.href,
  action = homeFeaturedDefaults.action,
  limit = 4,
}: {
  title?: string;
  href?: string;
  action?: string;
  limit?: number;
}) {
  const products = await getCommerce().getProducts({ limit });

  return (
    <section className="py-8" data-reveal>
      <SectionHeading title={title} href={href} action={action} />
      <div className="mt-12">
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
