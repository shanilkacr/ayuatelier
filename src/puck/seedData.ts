import type { Data } from "@measured/puck";
import {
  defaultHouseCta,
  defaultHouseSections,
  defaultMadeToOrderSteps,
} from "@/content/pageDefaults";
import { madeToOrderPageHeroDefaults, puckComponentDefs } from "./blockDefs";
import type { EditablePath } from "./paths";

type Block = { type: string; props: Record<string, unknown> };

function toData(title: string, blocks: Block[]): Data {
  return {
    root: { props: { title } },
    content: blocks.map((block, i) => ({
      type: block.type,
      props: { id: `${block.type}-seed-${i}`, ...block.props },
    })),
  };
}

/** Puck data that reproduces the hardcoded page, so editing starts from what is live. */
export function getSeedData(path: EditablePath): Data {
  if (path === "") {
    return toData("", [
      { type: "HomeHero", props: { ...puckComponentDefs.HomeHero.defaultProps } },
      { type: "BrandPoints", props: { ...puckComponentDefs.BrandPoints.defaultProps } },
      { type: "FeaturedProducts", props: { ...puckComponentDefs.FeaturedProducts.defaultProps } },
      { type: "CollectionsList", props: { ...puckComponentDefs.CollectionsList.defaultProps } },
    ]);
  }

  if (path === "pages/house") {
    return toData("The House", [
      { type: "PageHero", props: { ...puckComponentDefs.PageHero.defaultProps } },
      ...defaultHouseSections.map((section, i) => ({
        type: "ImageText",
        props: {
          title: section.title,
          body: section.body.join("\n\n"),
          imageAlt: section.image.altText,
          imageSide: i % 2 === 1 ? "right" : "left",
        },
      })),
      { type: "StatementCta", props: { ...defaultHouseCta } },
    ]);
  }

  return toData("Made to Order", [
    { type: "PageHero", props: { ...madeToOrderPageHeroDefaults } },
    { type: "Steps", props: { heading: "How it works", steps: defaultMadeToOrderSteps } },
    { type: "RequestSection", props: { ...puckComponentDefs.RequestSection.defaultProps } },
  ]);
}
