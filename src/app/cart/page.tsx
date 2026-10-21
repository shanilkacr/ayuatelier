import Link from "next/link";
import type { Metadata } from "next";
import { getCommerce } from "@/lib/commerce";
import { PageHeading } from "@/components/PageHeading";
import { RequestForm } from "@/components/RequestForm";
import { Media } from "@/components/Media";
import { editorialImage } from "@/content/products";

export const metadata: Metadata = {
  title: "Basket",
  description:
    "Ask for a piece to be made. Nothing is held in stock, so the basket is where a commission begins.",
};

/**
 * The basket.
 *
 * Nothing is held in stock, so there is no bag of goods to check out — asking
 * for a piece and basketing it are the same act. It sits at Shopify's own
 * /cart path, ready for phase two to put a real line-item cart here.
 */
export default async function BasketPage() {
  const products = await getCommerce().getProducts();

  return (
    <div className="py-16 md:py-20">
      <PageHeading title="Basket" />

      <section
        className="shell-grid mt-16 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-16"
        data-reveal
      >
        <Media
          image={editorialImage("request", "Ask for a piece to be made")}
          ratio={0.8}
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="md:pt-2">
          <p className="copy max-w-[46ch]">
            Nothing here is held in stock, so a basket is not a pile of things waiting to be paid
            for — it is the piece you would like made, and the note that starts it. Choose one
            below and we will write back within two working days with the cloth, the lead time and
            the price.
          </p>

          <div className="mt-12">
            <RequestForm products={products} />
          </div>

          <Link
            href="/pages/made-to-order"
            className="label label-mute link-underline mt-10 inline-block"
          >
            How made to order works
          </Link>
        </div>
      </section>
    </div>
  );
}
