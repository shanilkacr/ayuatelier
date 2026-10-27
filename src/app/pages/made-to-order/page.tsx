import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { StepsSection } from "@/components/StepsSection";
import { MadeToOrderRequestSection } from "@/components/MadeToOrderRequestSection";
import {
  defaultMadeToOrderSteps,
  madeToOrderHeroDefaults,
} from "@/content/pageDefaults";
import { getPublishedPuckPage, puckMetadataFromData } from "@/puck/getPublishedPage";
import { PuckServerRender } from "@/puck/PuckServerRender";

const PATH = "pages/made-to-order";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublishedPuckPage(PATH);
  const meta = puckMetadataFromData(data);
  if (meta.title) {
    return { title: meta.title, description: meta.description };
  }
  return {
    title: "Made to Order",
    description:
      "How commissioning a piece from AYU works, from first request to delivery — and the form to begin one.",
  };
}

export default async function MadeToOrderPage() {
  const puck = await getPublishedPuckPage(PATH);
  if (puck) return <PuckServerRender data={puck} />;

  return (
    <div className="py-16 md:py-20">
      <PageHero
        title={madeToOrderHeroDefaults.title}
        image={madeToOrderHeroDefaults.image}
      />

      <StepsSection heading="How it works" steps={defaultMadeToOrderSteps} />
      <MadeToOrderRequestSection />
    </div>
  );
}
