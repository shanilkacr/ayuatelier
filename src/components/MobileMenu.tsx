"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Media } from "./Media";
import { site } from "@/content/site";
import type { ChromeLink } from "@/content/siteChrome";
import { editorialImage } from "@/content/products";

/**
 * Full-screen menu for phones, opening under the header bar.
 *
 * Primary links first, then one image panel through to the wardrobe, then a
 * rule and the quieter links — the shape St Agni uses, in our own type.
 */
export function MobileMenu({
  open,
  onClose,
  nav,
  infoLinks,
}: {
  open: boolean;
  onClose: () => void;
  nav: ChromeLink[];
  infoLinks: ChromeLink[];
}) {
  /* Hold the page still behind the panel. Lenis does the locking: setting
     overflow on body would break the sticky header above it. */
  useEffect(() => {
    if (!open) return;

    window.__lenis?.stop();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className={`menu-panel md:hidden ${open ? "is-open" : ""}`}
      aria-hidden={!open}
      inert={!open}
    >
      <nav aria-label="Site" className="shell pt-10">
        <ul className="flex flex-col gap-6">
          {[...nav, { label: "Basket", href: "/cart" }].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="label" onClick={onClose}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell mt-12">
        <Link href="/collections/all" onClick={onClose} className="relative block">
          <Media
            image={editorialImage("collection-all", "Wardrobe")}
            ratio={16 / 10}
            sizes="100vw"
          />
          {/* A light frame needs a scrim under the label to stay legible. */}
          <span className="absolute inset-0 bg-ink/25" aria-hidden />
          <span className="label absolute inset-0 flex items-center justify-center text-paper">
            Wardrobe
          </span>
        </Link>
      </div>

      <div className="rule mt-12" />

      <nav aria-label="Information" className="shell py-10">
        <ul className="flex flex-col gap-4">
          {infoLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="label label-mute" onClick={onClose}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="label label-mute">
              {site.email}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
