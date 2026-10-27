import Link from "next/link";
import { Media } from "./Media";
import { Dissolve } from "./Dissolve";
import type { BrandPoint } from "@/content/pageDefaults";
import { defaultBrandPoints } from "@/content/pageDefaults";

/** Three panels on the brand, dissolving into one another as you scroll. */
export function BrandPoints({
  points = defaultBrandPoints,
  editing = false,
}: {
  points?: BrandPoint[];
  editing?: boolean;
}) {
  return (
    <section>
      <Dissolve labels={points.map((point) => point.title)} editing={editing}>
        {points.map((point) => (
          <article
            key={point.title}
            className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-start md:gap-14"
          >
            {/* On phones the title belongs to its own panel, not to a list of
                three at the top. */}
            <h3 className="label border-b border-rule pb-3 md:hidden">{point.title}</h3>

            <Media
              image={point.image}
              ratio={0.75}
              sizes="(max-width: 768px) 100vw, 32vw"
              className={editing ? "" : "max-h-[52svh] md:max-h-[60svh]"}
            />

            <div className="border-t border-rule pt-6 text-left">
              <p className="copy max-w-[44ch]">{point.body}</p>
              <div className="rule my-8" />
              <p className="label label-mute">{point.note}</p>
              <Link href={point.linkHref} className="label link-underline mt-8 inline-block">
                {point.linkLabel}
              </Link>
            </div>
          </article>
        ))}
      </Dissolve>
    </section>
  );
}
