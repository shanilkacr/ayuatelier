"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Entrance for anything marked `data-reveal`: a short fade and rise as it
 * comes into view, once, then forgotten.
 *
 * The hidden state is scoped to `.reveal-ready`, which this component adds,
 * so if the script never runs the page simply renders as normal.
 *
 * A product page streams its body in after the route has already committed,
 * so those nodes are not in the document when this effect first runs. Watching
 * later insertions is what lets them reveal; otherwise they stay invisible
 * until a full reload, when the markup is already present.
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
          // A data attribute, not a class: React owns `className` and will
          // strip a class we add the next time this tree renders.
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    const watch = (element: Element) => {
      if (!(element instanceof HTMLElement)) return;
      if (!element.hasAttribute("data-reveal") || element.hasAttribute("data-in")) return;
      observer.observe(element);
    };

    const watchTree = (node: Node) => {
      if (!(node instanceof Element)) return;
      if (node.hasAttribute("data-reveal")) watch(node);
      node.querySelectorAll("[data-reveal]:not([data-in])").forEach(watch);
    };

    document.querySelectorAll("[data-reveal]:not([data-in])").forEach(watch);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) watchTree(node);
      }
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
