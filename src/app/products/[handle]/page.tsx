import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getCommerce } from "@/lib/commerce";
import { Media } from "@/components/Media";
import { Accordion } from "@/components/Accordion";
import { ProductCard } from "@/components/ProductCard";
import { CommissionPanel } from "@/components/CommissionPanel";
import { formatMoney } from "@/components/Price";
import { site } from "@/content/site";

type Props = { params: Promise<{ handle: string }> };

export async function generateStaticParams() {
  const products = await getCommerce().getProducts();
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getCommerce().getProduct(handle);
  if (!product) return {};
  return {
    title: product.seo.title,
    description: product.seo.description,
    openGraph: { title: product.seo.title, description: product.seo.description },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Props) {
  const { handle } = await params;
  const commerce = getCommerce();
  const product = await commerce.getProduct(handle);
  if (!product) notFound();

  const all = await commerce.getProducts();
  const related = all.filter((p) => p.handle !== product.handle).slice(0, 4);

  const colourOption = product.options.find((o) => o.name === "Colour");
  const sizeValues = product.options.find((o) => o.name === "Size")?.values ?? [];
  const sizeCopy = sizeValues.includes("Made to measure")
    ? "XS — XL, or made to your measurements"
    : sizeValues.join(" or ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    brand: { "@type": "Brand", name: site.name },
    countryOfOrigin: product.madeIn,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/MadeToOrder",
      priceCurrency: product.price.currencyCode,
      ...(product.priceOnRequest ? {} : { price: product.price.amount }),
      url: `${site.url}/products/${product.handle}`,
    },
  };

  return (
    <article className="py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="shell grid gap-10 md:grid-cols-2 md:gap-20">
        {/* Images stack and scroll; the detail column rides along beside them. */}
        <div className="flex flex-col gap-4" data-reveal>
          {product.images.map((image, i) => (
            <Media
              key={i}
              image={image}
              ratio={2 / 3}
              priority={i === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              caption={`${product.title} — ${i + 1}`}
            />
          ))}
        </div>

        <div className="md:sticky md:top-[calc(var(--header-h)+32px)] md:h-fit" data-reveal>
          <h1 className="label label-wide">{product.title}</h1>
          <p className="label label-mute mt-3">{product.subtitle}</p>

          <p className="label mt-8">
            {product.priceOnRequest
              ? "Price on request"
              : formatMoney(product.price.amount, product.price.currencyCode)}
          </p>
          <p className="label label-mute mt-2">{product.leadTime}</p>

          <div className="copy mt-10 max-w-[48ch]">
            <p>{product.description}</p>
          </div>

          {colourOption && (
            <div className="mt-10">
              <p className="label label-mute">Colourways</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {colourOption.values.map((value) => (
                  <li key={value} className="label">
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10">
            <p className="label label-mute">Sizes</p>
            <p className="label mt-3">{sizeCopy}</p>
          </div>

          <CommissionPanel product={product} products={all} />
          <p className="copy mt-5 max-w-[44ch]">
            Sending a request commits you to nothing — we write back within two working days with
            the cloth, the lead time and the price, and answer anything you would like to know.
          </p>

          <div className="mt-16">
            <Accordion items={product.details} />
          </div>
        </div>
      </div>

      <section className="mt-32 md:mt-44">
        <h2 className="shell-grid label label-wide">Also on the loom</h2>
        <div className="shell-grid mt-12 grid grid-cols-2 gap-x-2 gap-y-14 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </section>
    </article>
  );
}

function ProductFallback() {
  return (
    <article className="py-12 md:py-16" aria-busy="true">
      <div className="shell grid gap-10 md:grid-cols-2 md:gap-20">
        <div className="aspect-[2/3] bg-clay" />
        <div className="flex flex-col gap-3 md:pt-1">
          <div className="h-3 w-40 bg-clay" />
          <div className="h-3 w-28 bg-clay" />
          <div className="mt-8 h-3 w-24 bg-clay" />
          <div className="mt-10 h-16 w-full max-w-[48ch] bg-clay" />
        </div>
      </div>
    </article>
  );
}
