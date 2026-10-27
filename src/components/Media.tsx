import type { Image as MediaImage } from "@/lib/commerce/types";

type Props = {
  image: MediaImage;
  /** width / height of the frame. 0.75 is the house product ratio (3:4). */
  ratio?: number;
  sizes?: string;
  priority?: boolean;
  /** Fill the parent's height instead of holding a ratio (used by the hero). */
  fill?: boolean;
  /** Where the crop holds when it has to cut — "top" keeps faces in frame. */
  focus?: "center" | "top";
  className?: string;
  /** Shown inside the placeholder while photography is pending. */
  caption?: string;
};

const FALLBACK_WIDTHS = [480, 960, 1600];

/**
 * One image primitive for the whole site.
 *
 * Phase 1 serves the pre-built WebP renditions in /public/images directly, so
 * the site is correct as a pure static export with no image server. Phase 2
 * passes a Shopify CDN url and the same srcSet is requested with ?width=.
 * A null url renders a proportioned placeholder, so layout is final before
 * photography lands.
 */
export function Media({
  image,
  ratio = 0.75,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = false,
  focus = "center",
  className = "",
  caption,
}: Props) {
  const widths = image.widths?.length ? image.widths : FALLBACK_WIDTHS;

  let src: string | null = null;
  let srcSet: string | undefined;

  if (image.url) {
    const isRemote = image.url.startsWith("http");
    const shopify = isRemote && image.url.includes("cdn.shopify.com");
    if (shopify || (!isRemote && widths.length > 0)) {
      const render = (w: number) =>
        shopify
          ? `${image.url}${image.url!.includes("?") ? "&" : "?"}width=${w}`
          : `${image.url}-${w}.webp`;
      srcSet = widths.map((w) => `${render(w)} ${w}w`).join(", ");
      src = render(widths[widths.length - 1]);
    } else {
      src = image.url;
    }
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-clay ${fill ? "h-full" : ""} ${className}`}
      style={fill ? undefined : { aspectRatio: String(ratio) }}
    >
      {src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={image.altText}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: focus === "top" ? "center 22%" : "center" }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="label label-mute label-wide text-center px-6">
            {caption ?? image.altText}
          </span>
        </div>
      )}
    </div>
  );
}
