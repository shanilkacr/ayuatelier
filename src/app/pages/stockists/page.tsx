import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { stockists } from "@/content/stockists";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Stockists",
  description: "Where AYU can be seen and tried on, and how to begin a partnership.",
};

export default function StockistsPage() {
  return (
    <div className="py-16 md:py-20">
      <PageHeading title="Stockists" />

      {/* The rooms themselves, set plainly, the way an address should read. */}
      <ul className="shell-grid mt-16 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-3">
        {stockists.map((stockist) => (
          <li key={stockist.name} data-reveal>
            <h2 className="label">{stockist.name}</h2>

            <address className="copy mt-3 not-italic">
              {stockist.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {stockist.map && (
                <a
                  href={stockist.map}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label label-mute link-underline"
                >
                  Map
                </a>
              )}
              {stockist.instagram && (
                <a
                  href={stockist.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label label-mute link-underline"
                >
                  Instagram
                </a>
              )}
              {stockist.site && (
                <a
                  href={stockist.site}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label label-mute link-underline"
                >
                  Website
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <section className="shell-grid mt-28 md:mt-36" data-reveal>
        <h2 className="label label-wide">Partnerships</h2>
        <p className="copy mt-6 max-w-[62ch]">
          We welcome considered partnerships with people who care how clothes are made. If you keep
          a shop, a studio, a hotel or a curated space and would like to carry AYU, or to hold a
          small reference collection so pieces can be tried before they are ordered, we would be
          glad to talk it through.
        </p>
        <p className="copy mt-5 max-w-[62ch]">
          Because everything is cut to order, these arrangements are built one at a time, around
          what suits your room and our makers.
        </p>
        <a href={`mailto:${site.email}`} className="btn mt-10">
          Contact us
        </a>
      </section>
    </div>
  );
}
