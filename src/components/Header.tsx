"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { defaultChrome, type SiteChrome } from "@/content/siteChrome";
import { siteImagePreviewUrl } from "@/puck/editor/siteImageLibrary";
import { MobileMenu } from "./MobileMenu";

/** Distance over which the landing wordmark settles to its normal size. */
const SHRINK_OVER = 240;

function logoSrc(url: string): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return siteImagePreviewUrl(url);
}

export function Header({
  pathnameOverride,
  chrome = defaultChrome(),
}: {
  pathnameOverride?: string;
  chrome?: SiteChrome;
} = {}) {
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const routerPathname = usePathname();
  const pathname = pathnameOverride ?? routerPathname;
  const isLanding = pathname === "/";

  /** 1 at the top of the landing page, 0 once scrolled past SHRINK_OVER. */
  const [mark, setMark] = useState(isLanding ? 1 : 0);
  const [navigatedFrom, setNavigatedFrom] = useState(pathname);

  // React to navigation during render rather than in an effect.
  if (pathname !== navigatedFrom) {
    setNavigatedFrom(pathname);
    if (open) setOpen(false);
    setMark(pathname === "/" ? 1 : 0);
  }

  /* Publish the header's full height so the hero can fill exactly what is
     left of the first screen. Measured only at full size, so a scrolled
     header never reports a short value. */
  useEffect(() => {
    const element = headerRef.current;
    if (!element || mark < 0.999) return;

    const publish = () => {
      document.documentElement.style.setProperty(
        "--header-max",
        `${Math.round(element.getBoundingClientRect().height)}px`,
      );
    };

    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(element);
    return () => observer.disconnect();
  }, [mark]);

  /* The live header height, published on every page so the mobile menu can
     open exactly beneath the bar. */
  useEffect(() => {
    const element = headerRef.current;
    if (!element) return;

    const publish = () => {
      document.documentElement.style.setProperty(
        "--header-now",
        `${Math.round(element.getBoundingClientRect().height)}px`,
      );
    };

    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isLanding) return;

    let frame = 0;
    const read = () => {
      frame = 0;
      setMark(1 - Math.min(window.scrollY / SHRINK_OVER, 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isLanding]);

  const wordmark = chrome.headerLogoUrl ? (
    <Link href="/" aria-label={chrome.headerLogoText} className="header-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoSrc(chrome.headerLogoUrl)}
        alt={chrome.headerLogoText}
        style={{ height: `calc(28px + 18px * ${mark})` }}
      />
    </Link>
  ) : (
    <Link
      href="/"
      aria-label={`${chrome.headerLogoText} — home`}
      className="wordmark"
      style={{ "--wm": mark } as React.CSSProperties}
    >
      {chrome.headerLogoText}
    </Link>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-paper shadow-none">
      {/* Phones: menu left, wordmark centred, cart right. */}
      <div className="shell grid grid-cols-[1fr_auto_1fr] items-center py-5 md:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="label justify-self-start"
        >
          {open ? "Close" : "Menu"}
        </button>

        {wordmark}

        <Link href="/cart" className="label justify-self-end">
          Basket
        </Link>
      </div>

      {/* Desktop: wordmark centred over the nav, cart at its end. */}
      <div className="hidden flex-col items-center pt-7 pb-5 md:flex">
        {wordmark}

        <nav aria-label="Site" className="mt-5">
          <ul className="flex items-center justify-center gap-10">
            {chrome.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="label link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="label link-underline">
                Basket
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="rule" />

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        nav={chrome.nav}
        infoLinks={chrome.footerSecondary}
      />
    </header>
  );
}
