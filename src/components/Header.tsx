"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/** Distance over which the landing wordmark settles to its normal size. */
const SHRINK_OVER = 240;

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-paper shadow-none">
      {/* Wordmark, centred, exactly as the parent house does it. */}
      <div className="flex flex-col items-center pt-7 pb-5">
        <Link
          href="/"
          aria-label="AYU — home"
          className="wordmark"
          style={{ "--wm": mark } as React.CSSProperties}
        >
          AYU
        </Link>

        <nav aria-label="Site" className="mt-5 hidden md:block">
          <ul className="flex items-center justify-center gap-10">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="label link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="label mt-5 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div className="rule" />

      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 bg-paper md:hidden">
          <nav aria-label="Site" className="shell pt-12">
            <ul className="flex flex-col gap-7">
              {[...site.nav, ...site.footer.secondary].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="label">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
