import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCommerce } from "@/lib/commerce";
import { Media } from "@/components/Media";
import { PageHero } from "@/components/PageHero";
import { Price } from "@/components/Price";
import { editorialImage } from "@/content/products";

export const metadata: Metadata = {
  title: "Rituals",
  description: "The small things that travel with you, made to order in the south of Sri Lanka.",
};

/** A page with one piece on it: the travel pouch, told in its own words. */
export default async function RitualsPage() {
  const product = await getCommerce().getProduct("mocha-travel-pouch");
  if (!product) notFound();

  return (
    <article className="py-16 md:py-20">
      <PageHero title="Rituals" image={editorialImage("rituals-1", "Rituals")} />

      <section className="shell-grid mt-24 grid gap-10 md:mt-32 md:grid-cols-2 md:gap-16" data-reveal>
        <Media
          image={editorialImage("rituals-2", product.title)}
          ratio={0.8}
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="md:pt-2">
          <h2 className="label label-wide">{product.title}</h2>
          <p className="label label-mute mt-3">{product.subtitle}</p>

          <div className="mt-8">
            <Price product={product} />
          </div>

          <div className="copy mt-10 max-w-[48ch]">
            <p>{product.description}</p>
          </div>

          <Link href={`/products/${product.handle}`} className="label link-underline mt-12 inline-block">
            View the pouch
          </Link>
        </div>
      </section>
    </article>
  );
}
