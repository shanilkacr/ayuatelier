/**
 * The pieces the basket offers, in the order the studio gave them. A piece
 * with a `handle` takes its colourways, sizes and lead time from that product;
 * a piece without one is requested by name alone until it has a product.
 */
export const BASKET_PIECES: { label: string; handle?: string }[] = [
  { label: "White Wrap Top", handle: "mihiri-wrap-blouse" },
  { label: "Mocha Wrap Top", handle: "osu-linen-set" },
  { label: "White Bandeau Top", handle: "pahana-tiered-dress" },
  { label: "Mocha Bandeau Top" },
  { label: "Linen Bandeau Top" },
  { label: "Mocha Travel Pouch", handle: "mocha-travel-pouch" },
  { label: "Ceramic Gua Sha" },
];
