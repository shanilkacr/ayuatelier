import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { BrandPoints } from "@/components/BrandPoints";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { CollectionsListSection } from "@/components/CollectionsListSection";
import { homeHeroDefaults } from "@/content/pageDefaults";
import { getPublishedPuckPage, puckMetadataFromData } from "@/puck/getPublishedPage";
import { PuckServerRender } from "@/puck/PuckServerRender";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublishedPuckPage("");
  const meta = puckMetadataFromData(data);
  if (meta.title) {
    return { title: meta.title, description: meta.description };
  }
  return {};
}

export default async function HomePage() {
  const puck = await getPublishedPuckPage("");
  if (puck) return <PuckServerRender data={puck} />;

  return (
    <>
      <Hero left={homeHeroDefaults.left} right={homeHeroDefaults.right} />
      <BrandPoints />
      <FeaturedProductsSection />
      <CollectionsListSection />
    </>
  );
}
