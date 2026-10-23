import type { Image } from "@/lib/commerce/types";
import { editorialImage } from "@/content/products";

export type BrandPoint = {
  title: string;
  body: string;
  note: string;
  linkLabel: string;
  linkHref: string;
  image: Image;
};

export type ImageTextBlock = {
  title: string;
  body: string[];
  image: Image;
};

export type StepItem = {
  step: string;
  title: string;
  body: string;
};

export const homeHeroDefaults = {
  left: editorialImage("hero-left", "AYU — Atelier One"),
  right: editorialImage("hero-right", "AYU — Atelier One"),
};

export const defaultBrandPoints: BrandPoint[] = [
  {
    title: "Made by hand",
    image: editorialImage("brand-one", "Made by hand"),
    body:
      "Every piece is cut and sewn by a small team of makers in the south, one garment at a time. We know their names, we pay them before the cloth leaves the loom, and we make nothing until you ask for it. Slowness here is not a style; it is what making well actually takes.",
    note: "Four to eight weeks, by one pair of hands",
    linkLabel: "How it works",
    linkHref: "/pages/made-to-order",
  },
  {
    title: "From the island",
    image: editorialImage("brand-two", "From the island"),
    body:
      "AYU is made entirely in southern Sri Lanka, within reach of the studio. Handloom cotton from weavers we visit, khadi spun by hand, linen, raw silk, indigo dyed in small batches nearby. Keeping the whole of it on the island is how these crafts stay alive, and how the people who practise them are paid properly.",
    note: "Sourced, woven, dyed and sewn in the south",
    linkLabel: "The house",
    linkHref: "/pages/house",
  },
  {
    title: "Made to be kept",
    image: editorialImage("brand-three", "Made to be kept"),
    body:
      "Natural fibres, generous seams and finishes that can be opened and repaired. These cloths soften with wear and take years to come into their own. We alter any piece without charge in its first year, because the most sustainable garment is the one already in your wardrobe.",
    note: "First alteration free, always",
    linkLabel: "Care",
    linkHref: "/pages/care",
  },
];

export const homeFeaturedDefaults = {
  title: "Wardrobe",
  href: "/collections/all",
  action: "View all",
};

export const homeCollectionsDefaults = {
  heading: "Collections",
  buttonLabel: "Explore the wardrobe",
  buttonHref: "/collections/all",
};

export const houseHeroDefaults = {
  title: "The House",
  image: editorialImage("house", "The House"),
};

export const defaultHouseSections: ImageTextBlock[] = [
  {
    title: "How it began",
    image: editorialImage("house-two", "How it began"),
    body: [
      "AYU began with a simple wish: to make beautiful clothes slowly, close to where their cloth comes from, and to make only what someone actually wants. Laura Sardinha founded the label in the south of Sri Lanka, among the weavers, dyers and tailors whose work the collection is built on.",
      "Nothing here is made in advance. Each piece is cut after you ask for it, by a small team working within reach of the studio. That means no overproduction, no end-of-season stock to discount, and no cloth cut for a garment nobody chose.",
    ],
  },
  {
    title: "The makers",
    image: editorialImage("house-three", "The makers"),
    body: [
      "We work with a handful of people, and we know all of them. Handloom cotton comes from weavers we visit; khadi is spun by hand; indigo is dyed in small batches nearby; linen and raw silk are finished in the studio. Weavers are paid before their cloth leaves the loom, because waiting on payment should not be their risk to carry.",
      "These are old crafts, and they are under real pressure from volume manufacturing. Keeping the whole of the collection on the island, in the hands of people who have practised this for a long time, is the most useful thing we can do about that.",
    ],
  },
];

export const defaultHouseCta = {
  body: "The least wasteful thing a label can do is not make what nobody asked for.",
  buttonLabel: "Commission a piece",
  buttonHref: "/pages/made-to-order",
};

export const madeToOrderHeroDefaults = {
  title: "Made to Order",
  image: editorialImage("made-to-order", "AYU — made to order"),
};

export const defaultMadeToOrderSteps: StepItem[] = [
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

export const defaultMadeToOrderRequest = {
  heading: "Begin a request",
  intro:
    "Choose the piece you have in mind. We read every request ourselves and reply within two working days — questions are always welcome.",
  image: editorialImage("request", "Begin a request"),
};
