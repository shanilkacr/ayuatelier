import { Media } from "./Media";
import type { Image } from "@/lib/commerce/types";

/**
 * Two frames side by side, full bleed and touching, filling the window below
 * the header.
 * On phones the second frame is dropped rather than stacked — a column of two
 * tall images pushes everything else off the first screen.
 */
export function Hero({ left, right }: { left: Image; right: Image }) {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2"
      style={{
        height: "calc(100svh - var(--header-max, var(--header-h-landing)))",
        minHeight: 420,
      }}
    >
      <Media image={left} fill priority sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="hidden h-full md:block">
        <Media image={right} fill priority sizes="50vw" />
      </div>
    </section>
  );
}
