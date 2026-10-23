import type { Image } from "@/lib/commerce/types";

/** Map optional Puck image fields onto the site's Image shape. */
export function resolvePuckImage(
  url: string | undefined,
  altText: string,
  fallback: Image,
): Image {
  if (!url?.trim()) return fallback;
  return {
    url: url.trim(),
    altText: altText || fallback.altText,
    widths: fallback.widths,
    aspect: fallback.aspect,
  };
}
