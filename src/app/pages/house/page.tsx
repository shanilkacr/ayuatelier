import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ImageTextSection } from "@/components/ImageTextSection";
import { StatementCta } from "@/components/StatementCta";
import {
  defaultHouseCta,
  defaultHouseSections,
  houseHeroDefaults,
} from "@/content/pageDefaults";
import { getPublishedPuckPage, puckMetadataFromData } from "@/puck/getPublishedPage";
import { PuckServerRender } from "@/puck/PuckServerRender";

const PATH = "pages/house";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublishedPuckPage(PATH);
  const meta = puckMetadataFromData(data);
  if (meta.title) {
    return { title: meta.title, description: meta.description };
  }
  return {
    title: "The House",
    description:
      "AYU is a made-to-order label from the south of Sri Lanka, founded by Laura Sardinha and made by a small team of local makers.",
  };
}

export default async function HousePage() {
  const puck = await getPublishedPuckPage(PATH);
  if (puck) return <PuckServerRender data={puck} />;

  return (
    <article className="py-16 md:py-20">
      <PageHero title={houseHeroDefaults.title} image={houseHeroDefaults.image} />

      {defaultHouseSections.map((section, i) => (
        <ImageTextSection
          key={section.title}
          title={section.title}
          body={section.body}
          image={section.image}
          imageSide={i % 2 === 1 ? "right" : "left"}
        />
      ))}

      <StatementCta
        body={defaultHouseCta.body}
        buttonLabel={defaultHouseCta.buttonLabel}
        buttonHref={defaultHouseCta.buttonHref}
      />
    </article>
  );
}
