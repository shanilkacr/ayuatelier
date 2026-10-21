import { Media } from "./Media";
import { PageHeading } from "./PageHeading";
import type { Image } from "@/lib/commerce/types";

/**
 * A sub-page opening: the title, then one wide frame sized so the two of them
 * together hold the first screen and nothing spills past the fold.
 */
export function PageHero({
  title,
  image,
  meta,
}: {
  title: string;
  image: Image;
  meta?: string;
}) {
  return (
    <>
      <PageHeading title={title} meta={meta} />

      {/* The gap under the title matches the page's own top padding, so the
          title sits in equal air. */}
      <div
        data-reveal
        className="shell-grid mt-16 md:mt-20"
        style={{
          height: "calc(100svh - var(--header-h) - 12.5rem)",
          minHeight: 220,
        }}
      >
        <Media image={image} fill focus="top" priority sizes="100vw" />
      </div>
    </>
  );
}
