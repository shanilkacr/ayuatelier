import imageIndex from "@/content/images.json";
import type { Image } from "@/lib/commerce/types";

type SiteFrame = { base: string; widths: number[]; aspect: number };

function findSiteFrame(url: string): SiteFrame | null {
  const base = url.replace(/-\d+\.webp$/, "");
  const frames: SiteFrame[] = [
    ...Object.values(imageIndex.editorial),
    ...Object.values(imageIndex.products).flat(),
  ];
  return frames.find((entry) => entry.base === url || entry.base === base) ?? null;
}

/** Map optional Puck image fields onto the site's Image shape. */
export function resolvePuckImage(
  url: string | undefined,
  altText: string,
  fallback: Image,
): Image {
  if (!url?.trim()) return fallback;
  const trimmed = url.trim();

  if (/^https?:\/\//i.test(trimmed)) {
    return {
      url: trimmed,
      altText: altText || fallback.altText,
      widths: [],
      aspect: fallback.aspect,
    };
  }

  const known = findSiteFrame(trimmed);
  if (known) {
    return {
      url: known.base,
      altText: altText || fallback.altText,
      widths: known.widths,
      aspect: known.aspect,
    };
  }

  return {
    url: trimmed,
    altText: altText || fallback.altText,
    widths: fallback.widths,
    aspect: fallback.aspect,
  };
}
