"use client";

import { Children, useEffect, useRef, useState } from "react";

/**
 * Scroll-driven crossfade with an index.
 *
 * The stage pins under the header while the section scrolls past; the panels
 * dissolve through one another in place. The numbered index on the left marks
 * the active panel in ink and the rest in grey, and each entry scrolls to its
 * own panel.
 *
 * Opacity is written straight to the DOM from a rAF-coalesced scroll listener;
 * only the active index changes React state, and only when it actually changes.
 *
 * Below md, and under prefers-reduced-motion, this is three sections in flow.
 */
export function Dissolve({
  labels,
  children,
  editing = false,
}: {
  labels: string[];
  children: React.ReactNode;
  /** Static stacked layout for the page editor, where window scroll is not the page. */
  editing?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const panels = [...root.querySelectorAll<HTMLElement>("[data-panel]")];
    if (panels.length === 0) return;

    const wide = window.matchMedia("(min-width: 768px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const apply = () => {
      frame = 0;

      if (!wide.matches || still.matches) {
        panels.forEach((panel) => {
          panel.style.setProperty("--o", "1");
          panel.dataset.active = "true";
          panel.inert = false;
        });
        return;
      }

      const span = Math.max(root.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-root.getBoundingClientRect().top, 0), span);
      const position = (scrolled / span) * (panels.length - 1);

      let next = 0;
      let strongest = -1;

      panels.forEach((panel, i) => {
        const linear = Math.min(Math.max(1 - Math.abs(position - i), 0), 1);
        const eased = linear * linear * (3 - 2 * linear); // smoothstep
        panel.style.setProperty("--o", eased.toFixed(3));
        if (eased > strongest) {
          strongest = eased;
          next = i;
        }
      });

      panels.forEach((panel, i) => {
        const isActive = i === next;
        panel.dataset.active = String(isActive);
        panel.inert = !isActive;
      });

      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    wide.addEventListener("change", onScroll);
    still.addEventListener("change", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wide.removeEventListener("change", onScroll);
      still.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /** Scroll to the stretch of the section where that panel is at full strength. */
  function goTo(index: number) {
    const root = ref.current;
    if (!root) return;

    const panels = root.querySelectorAll("[data-panel]").length;
    const span = Math.max(root.offsetHeight - window.innerHeight, 1);
    const top = root.offsetTop + (span * index) / Math.max(panels - 1, 1);

    if (window.__lenis) {
      window.__lenis.scrollTo(top, { duration: 1.2 });
      return;
    }
    window.scrollTo({ top, behavior: "smooth" });
  }

  if (editing) {
    return (
      <div className="dissolve dissolve--editing">
        {items.map((child, i) => (
          <div key={labels[i] ?? i} className="dissolve-stage shell dissolve-stage--editing">
            <nav className="dissolve-index" aria-label="On the house">
              <ol>
                <li>
                  <span className="label dissolve-index-item" data-active="true">
                    <span className="dissolve-index-number">{`0${i + 1}`}</span>
                    <span>{labels[i]}</span>
                  </span>
                </li>
              </ol>
            </nav>
            <div className="dissolve-panels">{child}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="dissolve"
      style={{ "--panels": items.length } as React.CSSProperties}
    >
      <div className="dissolve-stage shell">
        <nav className="dissolve-index hidden md:block" aria-label="On the house">
          <ol>
            {labels.map((label, i) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? "true" : undefined}
                  className="label dissolve-index-item"
                  data-active={i === active}
                >
                  <span className="dissolve-index-number">{`0${i + 1}`}</span>
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="dissolve-panels">
          {items.map((child, i) => (
            <div key={i} data-panel className="dissolve-panel">
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
