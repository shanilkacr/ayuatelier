import { site } from "@/content/site";

export type ChromeLink = { label: string; href: string };

export type SiteChrome = {
  headerLogoUrl: string;
  headerLogoText: string;
  nav: ChromeLink[];
  footerLogoUrl: string;
  footerLogoText: string;
  footerTagline: string;
  footerPrimary: ChromeLink[];
  footerSecondary: ChromeLink[];
};

export function defaultChrome(): SiteChrome {
  return {
    headerLogoUrl: "",
    headerLogoText: site.name,
    nav: site.nav.map((item) => ({ ...item })),
    footerLogoUrl: "",
    footerLogoText: site.name,
    footerTagline: `${site.tagline}, by a small team of makers.`,
    footerPrimary: site.footer.primary.map((item) => ({ ...item })),
    footerSecondary: site.footer.secondary.map((item) => ({ ...item })),
  };
}

function asLinks(value: unknown, fallback: ChromeLink[]): ChromeLink[] {
  if (!Array.isArray(value)) return fallback;
  const links = value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as { label?: unknown; href?: unknown };
      return {
        label: typeof row.label === "string" ? row.label : "",
        href: typeof row.href === "string" ? row.href : "",
      };
    })
    .filter((item): item is ChromeLink => item !== null);
  return links;
}

export function normalizeChrome(value: unknown): SiteChrome {
  const base = defaultChrome();
  if (!value || typeof value !== "object") return base;
  const row = value as Partial<SiteChrome>;
  return {
    headerLogoUrl: typeof row.headerLogoUrl === "string" ? row.headerLogoUrl : "",
    headerLogoText:
      typeof row.headerLogoText === "string" && row.headerLogoText.trim()
        ? row.headerLogoText
        : base.headerLogoText,
    nav: asLinks(row.nav, base.nav),
    footerLogoUrl: typeof row.footerLogoUrl === "string" ? row.footerLogoUrl : "",
    footerLogoText:
      typeof row.footerLogoText === "string" && row.footerLogoText.trim()
        ? row.footerLogoText
        : base.footerLogoText,
    footerTagline:
      typeof row.footerTagline === "string" ? row.footerTagline : base.footerTagline,
    footerPrimary: asLinks(row.footerPrimary, base.footerPrimary),
    footerSecondary: asLinks(row.footerSecondary, base.footerSecondary),
  };
}
