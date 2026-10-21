import type { Metadata } from "next";
import Link from "next/link";
import { Media } from "@/components/Media";
import { PageHero } from "@/components/PageHero";
import { editorialImage } from "@/content/products";

export const metadata: Metadata = {
  title: "The House",
  description:
    "AYU is a made-to-order label from the south of Sri Lanka, founded by Laura Sardinha and made by a small team of local makers.",
};

const SECTIONS = [
  {
    title: "How it began",
    image: "house-two" as const,
    body: [
      "AYU began with a simple wish: to make beautiful clothes slowly, close to where their cloth comes from, and to make only what someone actually wants. Laura Sardinha founded the label in the south of Sri Lanka, among the weavers, dyers and tailors whose work the collection is built on.",
      "Nothing here is made in advance. Each piece is cut after you ask for it, by a small team working within reach of the studio. That means no overproduction, no end-of-season stock to discount, and no cloth cut for a garment nobody chose.",
    ],
  },
  {
    title: "The makers",
    image: "house-three" as const,
    body: [
      "We work with a handful of people, and we know all of them. Handloom cotton comes from weavers we visit; khadi is spun by hand; indigo is dyed in small batches nearby; linen and raw silk are finished in the studio. Weavers are paid before their cloth leaves the loom, because waiting on payment should not be their risk to carry.",
      "These are old crafts, and they are under real pressure from volume manufacturing. Keeping the whole of the collection on the island, in the hands of people who have practised this for a long time, is the most useful thing we can do about that.",
    ],
  },
];


export default function HousePage() {
  return (
    <article className="py-16 md:py-20">
      <PageHero title="The House" image={editorialImage("house", "The House")} />


      {/* Image beside text, sides alternating, so the reading never runs long. */}
      {SECTIONS.map((section, i) => (
        <section
          key={section.title}
          className="shell mt-16 grid gap-10 first:mt-16 md:mt-28 md:grid-cols-2 md:items-center md:gap-20 md:first:mt-20"
          data-reveal
        >
          <div className={i % 2 === 1 ? "md:order-2" : ""}>
            <Media
              image={editorialImage(section.image, section.title)}
              ratio={0.8}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="text-left">
            <h2 className="label label-wide">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="copy mt-6 max-w-[46ch]">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}


      <section className="shell mt-24 text-center md:mt-32" data-reveal>
        <p className="copy mx-auto max-w-[44ch]">
          The least wasteful thing a label can do is not make what nobody asked for.
        </p>
        <Link href="/pages/made-to-order" className="btn mt-10">
          Commission a piece
        </Link>
      </section>
    </article>
  );
}
