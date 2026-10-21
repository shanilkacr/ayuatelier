import Link from "next/link";
import { Media } from "./Media";
import { Dissolve } from "./Dissolve";
import { editorialImage } from "@/content/products";

const POINTS = [
  {
    title: "Made by hand",
    image: "brand-one" as const,
    body:
      "Every piece is cut and sewn by a small team of makers in the south, one garment at a time. We know their names, we pay them before the cloth leaves the loom, and we make nothing until you ask for it. Slowness here is not a style; it is what making well actually takes.",
    note: "Four to eight weeks, by one pair of hands",
    link: { label: "How it works", href: "/pages/made-to-order" },
  },
  {
    title: "From the island",
    image: "brand-two" as const,
    body:
      "AYU is made entirely in southern Sri Lanka, within reach of the studio. Handloom cotton from weavers we visit, khadi spun by hand, linen, raw silk, indigo dyed in small batches nearby. Keeping the whole of it on the island is how these crafts stay alive, and how the people who practise them are paid properly.",
    note: "Sourced, woven, dyed and sewn in the south",
    link: { label: "The house", href: "/pages/house" },
  },
  {
    title: "Made to be kept",
    image: "brand-three" as const,
    body:
      "Natural fibres, generous seams and finishes that can be opened and repaired. These cloths soften with wear and take years to come into their own. We alter any piece without charge in its first year, because the most sustainable garment is the one already in your wardrobe.",
    note: "First alteration free, always",
    link: { label: "Care", href: "/pages/care" },
  },
];

/** Three panels on the brand, dissolving into one another as you scroll. */
export function BrandPoints() {
  return (
    <section>
      <Dissolve labels={POINTS.map((point) => point.title)}>
        {POINTS.map((point) => (
          <article
            key={point.title}
            className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-start md:gap-14"
          >
            {/* On phones the title belongs to its own panel, not to a list of
                three at the top. */}
            <h3 className="label border-b border-rule pb-3 md:hidden">{point.title}</h3>

            <Media
              image={editorialImage(point.image, point.title)}
              ratio={0.75}
              sizes="(max-width: 768px) 100vw, 32vw"
              className="max-h-[52svh] md:max-h-[60svh]"
            />

            <div className="border-t border-rule pt-6 text-left">
              <p className="copy max-w-[44ch]">{point.body}</p>
              <div className="rule my-8" />
              <p className="label label-mute">{point.note}</p>
              <Link href={point.link.href} className="label link-underline mt-8 inline-block">
                {point.link.label}
              </Link>
            </div>
          </article>
        ))}
      </Dissolve>
    </section>
  );
}
