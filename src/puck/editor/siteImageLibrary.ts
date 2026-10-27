import imageIndex from "@/content/images.json";

export type LibraryImageItem = {
  id: string;
  url: string;
  label: string;
  source: "site";
};

function thumbSrc(base: string, widths: number[]): string {
  const w = widths[0] ?? 480;
  return `${base}-${w}.webp`;
}

/** Flatten editorial and product frames from the static image index for the picker. */
export function getSiteLibraryImages(): LibraryImageItem[] {
  const items: LibraryImageItem[] = [];

  for (const [name, entry] of Object.entries(imageIndex.editorial)) {
    items.push({
      id: `editorial:${name}`,
      url: entry.base,
      label: name.replace(/-/g, " "),
      source: "site",
    });
  }

  for (const [handle, frames] of Object.entries(imageIndex.products)) {
    frames.forEach((entry, i) => {
      items.push({
        id: `product:${handle}:${i}`,
        url: entry.base,
        label: `${handle.replace(/-/g, " ")} — ${i + 1}`,
        source: "site",
      });
    });
  }

  return items;
}

export function siteImagePreviewUrl(base: string, widths?: number[]): string {
  if (base.startsWith("http")) return base;
  const entry =
    Object.values(imageIndex.editorial).find((e) => e.base === base) ??
    Object.values(imageIndex.products)
      .flat()
      .find((e) => e.base === base);
  const widthsList = widths ?? entry?.widths ?? [480];
  return thumbSrc(base, widthsList);
}
