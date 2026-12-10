import type { Image, Product } from "@/lib/commerce/types";
import imageIndex from "./images.json";

/**
 * The AYU catalogue, phase 1.
 *
 * Shape is identical to what the Shopify provider returns, so replacing this
 * file with a Storefront API call is the whole migration. Imagery is wired to
 * the WebP renditions built from the lookbook (see src/content/images.json);
 * names, copy and prices are the studio's to confirm.
 */

const SIZES = ["XS", "S", "M", "L", "XL"];

type Seed = {
  handle: keyof typeof imageIndex.products;
  title: string;
  subtitle: string;
  price: number;
  priceOnRequest?: boolean;
  /** Sizes offered, when not the standard XS–XL. */
  sizes?: string[];
  leadTime?: string;
  description: string;
  materials: string[];
  colourways: string[];
  collections: string[];
};

const seeds: Seed[] = [
  {
    handle: "mihiri-wrap-blouse",
    title: "White Wrap Top",
    subtitle: "Cotton voile, full sleeve, tie waist",
    sizes: ["S/M", "M/L"],
    price: 290,
    description:
      "A wrap blouse in a fine cotton voile, cut with a deep V and a full sleeve gathered at the cuff. It ties at the waist and can be worn loose or drawn in. The cloth is woven on the island, light enough for the heat of the day, and holds its shape through a wash.",
    materials: ["Cotton voile", "Self-fabric ties", "French seams throughout"],
    colourways: ["Undyed white", "Bone"],
    collections: ["separates", "cotton"],
  },
  {
    handle: "madu-sarong-skirt",
    title: "Madu Sarong Skirt",
    subtitle: "Handwoven cotton, wrapped, ankle length",
    price: 240,
    description:
      "A wrapped sarong skirt in handwoven cotton, taken to the ankle with a soft flare at the hem. It fastens at the waist with a single tie, so it sits where you want it to sit. Worn here in clay, the colour the island takes most easily.",
    materials: ["Handwoven cotton", "Single waist tie", "Hand-rolled hem"],
    colourways: ["Clay", "Undyed", "Ink"],
    collections: ["separates", "cotton"],
  },
  {
    handle: "osu-linen-set",
    title: "Mocha Wrap Top",
    subtitle: "Washed linen, wrap top and short",
    sizes: ["S/M", "M/L"],
    price: 420,
    leadTime: "Made to order — 5 to 6 weeks",
    description:
      "A two-piece in washed linen: a wrap top with a wide sleeve and a tie at the waist, and a short cut easy through the leg with a drawn waistband. Made as a set, and just as happily worn as either half of one.",
    materials: ["Washed linen, 190gsm", "Self-fabric tie", "Drawstring waist"],
    colourways: ["Cacao", "Undyed", "Ash"],
    collections: ["sets", "silk-linen"],
  },
  {
    handle: "thala-bandeau",
    title: "Thala Bandeau",
    subtitle: "Raw silk, back ties, gathered",
    sizes: ["One size"],
    price: 260,
    description:
      "A straight bandeau in raw silk, gathered at the bust and closed with two long ties that fall down the back. The silk is woven undyed, and each length takes the light a little differently.",
    materials: ["Raw mulberry silk", "Grosgrain back ties", "Fully lined bodice"],
    colourways: ["Olive", "Bone", "Clay"],
    collections: ["separates", "silk-linen"],
  },
  {
    handle: "veli-column-skirt",
    title: "Veli Column Skirt",
    subtitle: "Cotton gauze, floor length, slipped",
    price: 340,
    description:
      "A column skirt in a double cotton gauze, falling from the natural waist to the floor with no break. There is weight in the hem so it moves slowly. Worn with the Thala Bandeau, or alone with a shirt.",
    materials: ["Double cotton gauze", "Weighted hem", "Concealed side opening"],
    colourways: ["Undyed white", "Bone"],
    collections: ["separates", "cotton"],
  },
  {
    handle: "pahana-tiered-dress",
    title: "White Bandeau Top",
    subtitle: "Cotton gauze, strapless, above the knee",
    sizes: ["One size"],
    price: 310,
    description:
      "A short strapless dress in cotton gauze, built from three soft tiers so it falls away from the body. Smocked through the bust and nowhere else. The piece we expect to see worn most, and worn until it is soft.",
    materials: ["Cotton gauze", "Three-tier construction", "Smocked bust"],
    colourways: ["Undyed white", "Bone"],
    collections: ["dresses", "cotton"],
  },
  {
    handle: "seru-dress",
    title: "Seru Dress",
    subtitle: "Cotton gauze, strapless, floor length",
    price: 480,
    leadTime: "Made to order — 6 to 7 weeks",
    description:
      "The long version of the house silhouette: strapless, gathered at the bust, falling the full length of the body with a train of cloth behind it. Cut to your own measurements — at this length, nothing else hangs properly.",
    materials: ["Double cotton gauze", "Smocked bodice", "Cut to measure"],
    colourways: ["Undyed white", "Bone"],
    collections: ["dresses", "cotton"],
  },
  {
    handle: "mocha-travel-pouch",
    title: "Mocha Travel Pouch",
    subtitle: "Textured cotton, zipped, travel size",
    // Draft copy and no price yet: the studio to confirm. Shown as "Price on request".
    price: 0,
    priceOnRequest: true,
    sizes: ["One size"],
    description:
      "A zipped travel pouch in a textured cotton, with a wide mouth that opens flat so everything inside is in reach. Made for the small things that travel with you, and finished with a woven AYU label.",
    materials: ["Textured cotton", "Metal zip", "Woven AYU label"],
    colourways: ["Mocha"],
    collections: [],
  },
];

const DEFAULT_DETAILS = [
  {
    title: "Made to order",
    body: "Cut and sewn for you after you ask for it, by a small team in the south of Sri Lanka. Your measurements, your colourway, your cloth — and nothing made that nobody wanted.",
  },
  {
    title: "Care",
    body: "Hand wash cool, or dry clean with someone you trust. Dry flat in the shade and press on the reverse while slightly damp. If anything gives way, write to us — seams are left generous so a piece can be mended.",
  },
  {
    title: "Shipping & returns",
    body: "Sent from the south of Sri Lanka, insured and tracked, within three days of being finished. Because each piece is cut for you, we confirm cloth, colour and fit in writing first — and if anything arrives wrong, we will put it right.",
  },
];

/** Pulls the WebP renditions built from the lookbook for a given handle. */
function imagesFor(handle: Seed["handle"], title: string): Image[] {
  return imageIndex.products[handle].map((entry, i) => ({
    url: entry.base,
    widths: entry.widths,
    aspect: entry.aspect,
    altText: `${title} — view ${i + 1}`,
  }));
}

export function editorialImage(name: keyof typeof imageIndex.editorial, altText: string): Image {
  const entry = imageIndex.editorial[name];
  return { url: entry.base, widths: entry.widths, aspect: entry.aspect, altText };
}

function toProduct(seed: Seed, index: number): Product {
  const leadTime = seed.leadTime ?? "Made to order — 4 to 5 weeks";
  const images = imagesFor(seed.handle, seed.title);

  const sizes = seed.sizes ?? SIZES;
  const variants = seed.colourways.flatMap((colour) =>
    sizes.map((size) => ({
      id: `${seed.handle}:${colour}:${size}`.toLowerCase().replace(/\s+/g, "-"),
      title: `${colour} / ${size}`,
      availableForSale: true,
      price: { amount: seed.price, currencyCode: "USD" },
      selectedOptions: [
        { name: "Colour", value: colour },
        { name: "Size", value: size },
      ],
    })),
  );

  return {
    id: `ayu-${index + 1}`,
    handle: seed.handle,
    title: seed.title.toUpperCase(),
    subtitle: seed.subtitle,
    description: seed.description,
    descriptionHtml: seed.description
      .split("\n\n")
      .map((p) => `<p>${p}</p>`)
      .join(""),
    leadTime,
    priceOnRequest: Boolean(seed.priceOnRequest),
    price: { amount: seed.price, currencyCode: "USD" },
    featuredImage: images[0],
    images,
    options: [
      { name: "Colour", values: seed.colourways },
      { name: "Size", values: seed.sizes ?? [...SIZES, "Made to measure"] },
    ],
    variants,
    details: [
      { title: "Materials", body: seed.materials.join(". ") + "." },
      ...DEFAULT_DETAILS,
    ],
    materials: seed.materials,
    madeIn: "Southern Sri Lanka",
    collectionHandles: seed.collections,
    tags: ["made to order", "southern sri lanka", "naturally sourced"],
    availableForSale: true,
    seo: {
      title: seed.title,
      description: `${seed.subtitle}. Made to order in the south of Sri Lanka.`,
    },
  };
}

export const products: Product[] = seeds.map(toProduct);
