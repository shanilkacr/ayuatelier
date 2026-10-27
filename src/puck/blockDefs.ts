import type { Config } from "@measured/puck";
import {
  defaultBrandPoints,
  defaultHouseCta,
  defaultHouseSections,
  defaultMadeToOrderRequest,
  defaultMadeToOrderSteps,
  homeCollectionsDefaults,
  homeFeaturedDefaults,
  homeHeroDefaults,
  houseHeroDefaults,
  madeToOrderHeroDefaults,
} from "@/content/pageDefaults";

export type PuckImageFields = { imageUrl?: string; imageAlt?: string };

export type HomeHeroProps = {
  leftImageUrl?: string;
  leftImageAlt?: string;
  rightImageUrl?: string;
  rightImageAlt?: string;
};

export type BrandPointsProps = {
  points: {
    title: string;
    body: string;
    note: string;
    linkLabel: string;
    linkHref: string;
    imageUrl?: string;
    imageAlt?: string;
  }[];
};

export type FeaturedProductsProps = {
  title: string;
  href: string;
  action: string;
};

export type CollectionsListProps = {
  heading: string;
  buttonLabel: string;
  buttonHref: string;
};

export type PageHeroBlockProps = {
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
};

export type ImageTextBlockProps = {
  title: string;
  body: string;
  imageUrl?: string;
  imageAlt?: string;
  imageSide: "left" | "right";
};

export type StepsBlockProps = {
  heading: string;
  steps: { step: string; title: string; body: string }[];
};

export type StatementCtaBlockProps = {
  body: string;
  buttonLabel: string;
  buttonHref: string;
};

export type RequestSectionProps = {
  heading: string;
  intro: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type StatementProps = { heading: string; body: string; linkLabel?: string; linkHref?: string };
export type EditorialPairProps = {
  heading: string;
  subheading?: string;
  body: string;
  notes?: string;
  imageUrl?: string;
  linkLabel?: string;
  linkHref?: string;
  imageSide: "left" | "right";
};
export type LayoutHeroProps = { caption: string; ratio: "16:9" | "4:5" | "1:1"; imageUrl?: string };
export type CtaProps = { heading: string; body: string; buttonLabel: string; buttonHref: string };
export type RuleProps = { space: "small" | "medium" | "large" };

export type RootProps = { title?: string; description?: string };

export type PuckComponentMap = {
  HomeHero: HomeHeroProps;
  BrandPoints: BrandPointsProps;
  FeaturedProducts: FeaturedProductsProps;
  CollectionsList: CollectionsListProps;
  PageHero: PageHeroBlockProps;
  ImageText: ImageTextBlockProps;
  Steps: StepsBlockProps;
  StatementCta: StatementCtaBlockProps;
  RequestSection: RequestSectionProps;
  Statement: StatementProps;
  EditorialPair: EditorialPairProps;
  LayoutHero: LayoutHeroProps;
  Cta: CtaProps;
  Rule: RuleProps;
};

const brandPointDefaults = defaultBrandPoints.map((p) => ({
  title: p.title,
  body: p.body,
  note: p.note,
  linkLabel: p.linkLabel,
  linkHref: p.linkHref,
  imageUrl: p.image.url ?? "",
  imageAlt: p.image.altText,
}));

export const puckCategories: Config<PuckComponentMap>["categories"] = {
  hero: { title: "Hero", components: ["HomeHero", "PageHero", "LayoutHero"] },
  content: {
    title: "Content",
    components: ["BrandPoints", "ImageText", "Steps", "Statement", "EditorialPair"],
  },
  commerce: { title: "Commerce", components: ["FeaturedProducts", "CollectionsList", "RequestSection"] },
  cta: { title: "Calls to action", components: ["StatementCta", "Cta"] },
  layout: { title: "Layout", components: ["Rule"] },
};

export const puckComponentDefs = {
  HomeHero: {
    label: "Home hero (two frames)",
    fields: {
      leftImageUrl: { type: "text", label: "Left image URL" },
      leftImageAlt: { type: "text", label: "Left image alt" },
      rightImageUrl: { type: "text", label: "Right image URL" },
      rightImageAlt: { type: "text", label: "Right image alt" },
    },
    defaultProps: {
      leftImageAlt: homeHeroDefaults.left.altText,
      rightImageAlt: homeHeroDefaults.right.altText,
    },
  },

  BrandPoints: {
    label: "Brand points",
    fields: {
      points: {
        type: "array",
        arrayFields: {
          title: { type: "text" },
          body: { type: "textarea" },
          note: { type: "text" },
          linkLabel: { type: "text" },
          linkHref: { type: "text" },
          imageUrl: { type: "text", label: "Image URL" },
          imageAlt: { type: "text", label: "Image alt" },
        },
        defaultItemProps: brandPointDefaults[0],
      },
    },
    defaultProps: { points: brandPointDefaults },
  },

  FeaturedProducts: {
    label: "Featured products",
    fields: {
      title: { type: "text" },
      href: { type: "text" },
      action: { type: "text", label: "Link label" },
    },
    defaultProps: homeFeaturedDefaults,
  },

  CollectionsList: {
    label: "Collections list",
    fields: {
      heading: { type: "text" },
      buttonLabel: { type: "text" },
      buttonHref: { type: "text" },
    },
    defaultProps: homeCollectionsDefaults,
  },

  PageHero: {
    label: "Page hero",
    fields: {
      title: { type: "text" },
      meta: { type: "text" },
      imageUrl: { type: "text", label: "Image URL" },
      imageAlt: { type: "text", label: "Image alt" },
    },
    defaultProps: {
      title: houseHeroDefaults.title,
      imageAlt: houseHeroDefaults.image.altText,
    },
  },

  ImageText: {
    label: "Image + text",
    fields: {
      title: { type: "text" },
      body: { type: "textarea", label: "Body (one paragraph per line break)" },
      imageUrl: { type: "text", label: "Image URL" },
      imageAlt: { type: "text", label: "Image alt" },
      imageSide: {
        type: "radio",
        options: [
          { label: "Left", value: "left" },
          { label: "Right", value: "right" },
        ],
      },
    },
    defaultProps: {
      title: defaultHouseSections[0].title,
      body: defaultHouseSections[0].body.join("\n\n"),
      imageAlt: defaultHouseSections[0].image.altText,
      imageSide: "left",
    },
  },

  Steps: {
    label: "Numbered steps",
    fields: {
      heading: { type: "text" },
      steps: {
        type: "array",
        arrayFields: {
          step: { type: "text" },
          title: { type: "text" },
          body: { type: "textarea" },
        },
        defaultItemProps: defaultMadeToOrderSteps[0],
      },
    },
    defaultProps: { heading: "How it works", steps: defaultMadeToOrderSteps },
  },

  StatementCta: {
    label: "Statement + button",
    fields: {
      body: { type: "textarea" },
      buttonLabel: { type: "text" },
      buttonHref: { type: "text" },
    },
    defaultProps: defaultHouseCta,
  },

  RequestSection: {
    label: "Request form",
    fields: {
      heading: { type: "text" },
      intro: { type: "textarea" },
      imageUrl: { type: "text", label: "Image URL" },
      imageAlt: { type: "text", label: "Image alt" },
    },
    defaultProps: {
      heading: defaultMadeToOrderRequest.heading,
      intro: defaultMadeToOrderRequest.intro,
      imageAlt: defaultMadeToOrderRequest.image.altText,
    },
  },

  Statement: {
    label: "Centred statement",
    fields: {
      heading: { type: "text" },
      body: { type: "textarea" },
      linkLabel: { type: "text" },
      linkHref: { type: "text" },
    },
    defaultProps: {
      heading: "Nothing is made until it is asked for",
      body: "Each piece is cut after you request it, from cloth woven on this island.",
    },
  },

  EditorialPair: {
    label: "Editorial pair",
    fields: {
      heading: { type: "text" },
      subheading: { type: "text" },
      body: { type: "textarea" },
      notes: { type: "textarea", label: "Notes, one per line" },
      imageUrl: { type: "text", label: "Image URL" },
      linkLabel: { type: "text" },
      linkHref: { type: "text" },
      imageSide: {
        type: "radio",
        options: [
          { label: "Left", value: "left" },
          { label: "Right", value: "right" },
        ],
      },
    },
    defaultProps: { heading: "Piece", body: "", imageSide: "left" },
  },

  LayoutHero: {
    label: "Full-bleed image",
    fields: {
      imageUrl: { type: "text", label: "Image URL" },
      caption: { type: "text", label: "Caption / alt" },
      ratio: {
        type: "select",
        options: [
          { label: "16:9", value: "16:9" },
          { label: "4:5", value: "4:5" },
          { label: "1:1", value: "1:1" },
        ],
      },
    },
    defaultProps: { caption: "Image", ratio: "16:9" },
  },

  Cta: {
    label: "Request call to action",
    fields: {
      heading: { type: "text" },
      body: { type: "textarea" },
      buttonLabel: { type: "text" },
      buttonHref: { type: "text" },
    },
    defaultProps: {
      heading: "Commission a piece",
      body: "A request places nothing and commits you to nothing.",
      buttonLabel: "Begin a request",
      buttonHref: "/pages/made-to-order",
    },
  },

  Rule: {
    label: "Rule / space",
    fields: {
      space: {
        type: "select",
        options: [
          { label: "Small", value: "small" },
          { label: "Medium", value: "medium" },
          { label: "Large", value: "large" },
        ],
      },
    },
    defaultProps: { space: "medium" },
  },
};

export const puckRoot: Config<PuckComponentMap>["root"] = {
  fields: {
    title: { type: "text", label: "Page title" },
    description: { type: "textarea", label: "Meta description" },
  },
};

export const madeToOrderPageHeroDefaults = {
  title: madeToOrderHeroDefaults.title,
  imageAlt: madeToOrderHeroDefaults.image.altText,
};
