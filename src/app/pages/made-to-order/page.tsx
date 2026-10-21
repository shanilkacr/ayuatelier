import { Suspense } from "react";
import type { Metadata } from "next";
import { getCommerce } from "@/lib/commerce";
import { RequestForm } from "@/components/RequestForm";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { editorialImage } from "@/content/products";

export const metadata: Metadata = {
  title: "Made to Order",
  description:
    "How commissioning a piece from AYU works, from first request to delivery — and the form to begin one.",
};

const STEPS = [
  {
    step: "01",
    title: "Request",
    body: "Choose a piece and tell us the colourway, the size or your measurements. Nothing is committed.",
  },
  {
    step: "02",
    title: "Confirmation",
    body: "We reply within two working days with the cloth, the lead time and the price.",
  },
  {
    step: "03",
    title: "Making",
    body: "On your word the cloth is cut — four to eight weeks, by one maker.",
  },
  {
    step: "04",
    title: "Delivery",
    body: "Sent from the south, insured and tracked, within three days of being finished.",
  },
];


export default async function MadeToOrderPage() {
  const products = await getCommerce().getProducts();

  return (
    <div className="py-16 md:py-20">
      <PageHero
        title="Made to Order"
        image={editorialImage("made-to-order", "AYU — made to order")}
      />

      {/* The process, open all the way down — no accordion to work through. */}
      <section className="shell-grid mt-24 md:mt-32">
        <h2 className="label label-wide">How it works</h2>

        {/* Four steps read across, in the order they happen. */}
        <ol className="mt-12 grid gap-10 border-t border-rule pt-8 md:grid-cols-4 md:gap-8">
          {STEPS.map((item) => (
            <li key={item.title}>
              <span className="label label-mute">{item.step}</span>
              <h3 className="label mt-3">{item.title}</h3>
              <p className="copy mt-3 text-left">{item.body}</p>
            </li>
          ))}
        </ol>

      </section>

      <section className="shell-grid mt-24 grid gap-10 md:mt-32 md:grid-cols-2 md:gap-16">
        <Media
          image={editorialImage("request", "Begin a request")}
          ratio={0.8}
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="md:pt-2">
          <h2 className="label label-wide">Begin a request</h2>
          <p className="copy mt-6 max-w-[46ch]">
            Choose the piece you have in mind. We read every request ourselves and reply within two
            working days — questions are always welcome.
          </p>

          <div className="mt-12">
            <Suspense fallback={<p className="label label-mute">Loading the form</p>}>
              <RequestForm products={products} />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
