import { Media } from "./Media";
import type { Image } from "@/lib/commerce/types";

export function ImageTextSection({
  title,
  body,
  image,
  imageSide = "left",
}: {
  title: string;
  body: string[];
  image: Image;
  imageSide?: "left" | "right";
}) {
  return (
    <section
      className="shell mt-16 grid gap-10 first:mt-16 md:mt-28 md:grid-cols-2 md:items-center md:gap-20 md:first:mt-20"
      data-reveal
    >
      <div className={imageSide === "right" ? "md:order-2" : ""}>
        <Media image={image} ratio={0.8} sizes="(max-width: 768px) 100vw, 50vw" />
      </div>

      <div className="text-left">
        <h2 className="label label-wide">{title}</h2>
        {body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="copy mt-6 max-w-[46ch]">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
