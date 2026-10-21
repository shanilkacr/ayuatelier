import Link from "next/link";
import { getCommerce } from "@/lib/commerce";
import { editorialImage } from "@/content/products";
import { Hero } from "@/components/Hero";
import { BrandPoints } from "@/components/BrandPoints";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";


export default async function HomePage() {
  const commerce = getCommerce();
  const [featured, collections] = await Promise.all([
    commerce.getProducts({ limit: 4 }),
    commerce.getCollections(),
  ]);

  return (
    <>
      {/* Two frames, edge to edge, holding the first screen on their own. */}
      <Hero
        left={editorialImage("hero-left", "AYU — Atelier One")}
        right={editorialImage("hero-right", "AYU — Atelier One")}
      />

      <BrandPoints />

      <section className="py-8" data-reveal>
        <SectionHeading title="Wardrobe" href="/collections/all" />
        <div className="mt-12">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="shell-grid py-24" data-reveal>
        <h2 className="label label-wide">Collections</h2>
        <ul className="mt-10 flex flex-col">
          {collections.map((collection) => (
            <li key={collection.handle} className="border-b border-rule">
              <Link
                href={`/collections/${collection.handle}`}
                className="flex items-baseline justify-between py-5"
              >
                <span className="label">{collection.title}</span>
                <span className="label label-mute">
                  {collection.productHandles.length} pieces
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/collections/all" className="btn mt-12">
          Explore the wardrobe
        </Link>
      </section>
    </>
  );
}
