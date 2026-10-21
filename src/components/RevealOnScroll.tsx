"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Entrance for anything marked `data-reveal`: a short fade and rise as it
 * comes into view, once, then forgotten.
 *
 * The hidden state is scoped to `.reveal-ready`, which this component adds,
 * so if the script never runs the page simply renders as normal.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("reveal-ready");
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    document
      .querySelectorAll("[data-reveal]:not(.is-in)")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
