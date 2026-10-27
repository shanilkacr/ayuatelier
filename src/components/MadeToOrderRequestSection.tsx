import { getCommerce } from "@/lib/commerce";
import type { Image } from "@/lib/commerce/types";
import { RequestForm } from "./RequestForm";
import { Media } from "./Media";
import { defaultMadeToOrderRequest } from "@/content/pageDefaults";

export async function MadeToOrderRequestSection({
  heading = defaultMadeToOrderRequest.heading,
  intro = defaultMadeToOrderRequest.intro,
  image = defaultMadeToOrderRequest.image,
}: {
  heading?: string;
  intro?: string;
  image?: Image;
}) {
  const products = await getCommerce().getProducts();

  return (
    <section
      className="shell-grid mt-24 grid gap-10 md:mt-32 md:grid-cols-2 md:gap-16"
      data-reveal
    >
      <Media image={image} ratio={0.8} sizes="(max-width: 768px) 100vw, 50vw" />

      <div className="md:pt-2">
        <h2 className="label label-wide">{heading}</h2>
        <p className="copy mt-6 max-w-[46ch]">{intro}</p>

        <div className="mt-12">
          <RequestForm products={products} />
        </div>
      </div>
    </section>
  );
}
