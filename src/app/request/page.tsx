import { Suspense } from "react";
import type { Metadata } from "next";
import { getCommerce } from "@/lib/commerce";
import { RequestForm } from "@/components/RequestForm";

export const metadata: Metadata = {
  title: "Request a piece",
  description:
    "Commission a piece from AYU. Choose the cloth, the colourway and the measurements; we begin the day you confirm.",
};

export default async function RequestPage() {
  const products = await getCommerce().getProducts();

  return (
    <div className="shell grid gap-16 py-16 md:grid-cols-[22rem_1fr] md:gap-28 md:py-20">
      <header className="md:sticky md:top-[calc(var(--header-h)+32px)] md:h-fit">
        <h1 className="label label-wide">Request a piece</h1>
        <p className="copy mt-6 max-w-[38ch]">
          There is no cart here, because nothing is made in advance. Each piece is cut for you, in
          the colourway you choose and, if you like, to your own measurements.
        </p>
        <p className="copy mt-5 max-w-[38ch]">
          Send it over and we will write back within two working days with the cloth, the lead time
          and the price. Nothing is committed until you say so, and questions are always welcome.
        </p>
      </header>

      <Suspense fallback={<p className="label label-mute">Loading the form</p>}>
        <RequestForm products={products} />
      </Suspense>
    </div>
  );
}
