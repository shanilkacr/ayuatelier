"use client";

import Link from "next/link";
import type { Config } from "@measured/puck";
import { Media } from "@/components/Media";

/**
 * AYU block library for the visual editor.
 *
 * Every block is made of the same primitives the hand-built pages use
 * (.label, .copy, Media, the shell gutter), so an editor-made page and a
 * developer-made page are typographically identical. Adding a block here
 * is the only way to add a block — there is no free-form rich text on
 * purpose, because the restraint is the design.
 */

type HeroProps = { caption: string; ratio: "16:9" | "4:5" | "1:1"; imageUrl?: string };
type StatementProps = { heading: string; body: string; linkLabel?: string; linkHref?: string };
type EditorialPairProps = {
  heading: string;
  subheading?: string;
  body: string;
  notes?: string;
  imageUrl?: string;
  linkLabel?: string;
  linkHref?: string;
  imageSide: "left" | "right";
};
type StepsProps = { heading: string; steps: { step: string; title: string; body: string }[] };
type CtaProps = { heading: string; body: string; buttonLabel: string; buttonHref: string };
type RuleProps = { space: "small" | "medium" | "large" };

const RATIOS: Record<HeroProps["ratio"], number> = {
  "16:9": 16 / 9,
  "4:5": 0.8,
  "1:1": 1,
};

export const config: Config<{
  Hero: HeroProps;
  Statement: StatementProps;
  EditorialPair: EditorialPairProps;
  Steps: StepsProps;
  Cta: CtaProps;
  Rule: RuleProps;
}> = {
  components: {
    Hero: {
      label: "Full-bleed image",
      fields: {
        imageUrl: { type: "text", label: "Image URL (leave empty for placeholder)" },
        caption: { type: "text", label: "Placeholder caption" },
        ratio: {
          type: "select",
          options: [
            { label: "16:9", value: "16:9" },
            { label: "4:5", value: "4:5" },
            { label: "1:1", value: "1:1" },
          ],
        },
      },
      defaultProps: { caption: "Image", ratio: "16:9" },
      render: ({ caption, ratio, imageUrl }) => (
        <section>
          <Media
            image={{ url: imageUrl || null, altText: caption }}
            ratio={RATIOS[ratio]}
            sizes="100vw"
            caption={caption}
          />
        </section>
      ),
    },

    Statement: {
      label: "Centred statement",
      fields: {
        heading: { type: "text" },
        body: { type: "textarea" },
        linkLabel: { type: "text" },
        linkHref: { type: "text" },
      },
      defaultProps: {
        heading: "Nothing is made until it is asked for",
        body: "Each piece is cut after you request it, from cloth woven on this island.",
      },
      render: ({ heading, body, linkLabel, linkHref }) => (
        <section className="shell py-28 text-center md:py-40">
          <h2 className="label label-wide">{heading}</h2>
          <p className="copy mx-auto mt-8 max-w-[46ch]">{body}</p>
          {linkLabel && linkHref && (
            <Link href={linkHref} className="label link-underline mt-10 inline-block">
              {linkLabel}
            </Link>
          )}
        </section>
      ),
    },

    EditorialPair: {
      label: "Image + text",
      fields: {
        heading: { type: "text" },
        subheading: { type: "text" },
        body: { type: "textarea" },
        notes: { type: "textarea", label: "Notes, one per line" },
        imageUrl: { type: "text", label: "Image URL (optional)" },
        linkLabel: { type: "text" },
        linkHref: { type: "text" },
        imageSide: {
          type: "radio",
          options: [
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
          ],
        },
      },
      defaultProps: { heading: "Piece", body: "", imageSide: "left" },
      render: ({ heading, subheading, body, notes, imageUrl, linkLabel, linkHref, imageSide }) => (
        <section className="shell grid gap-10 py-28 md:grid-cols-2 md:gap-20 md:py-40">
          <div className={imageSide === "right" ? "md:order-2" : ""}>
            <Media
              image={{ url: imageUrl || null, altText: heading }}
              ratio={0.8}
              sizes="(max-width: 768px) 100vw, 50vw"
              caption={heading}
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="label label-wide">{heading}</h2>
            {subheading && <p className="label label-mute mt-3">{subheading}</p>}
            <p className="copy mt-8 max-w-[48ch] whitespace-pre-line">{body}</p>
            {notes && (
              <ul className="mt-10 flex flex-col gap-2">
                {notes.split("\n").filter(Boolean).map((note) => (
                  <li key={note} className="label label-mute">
                    {note}
                  </li>
                ))}
              </ul>
            )}
            {linkLabel && linkHref && (
              <Link href={linkHref} className="label link-underline mt-10 self-start">
                {linkLabel}
              </Link>
            )}
          </div>
        </section>
      ),
    },

    Steps: {
      label: "Numbered steps",
      fields: {
        heading: { type: "text" },
        steps: {
          type: "array",
          arrayFields: {
            step: { type: "text" },
            title: { type: "text" },
            body: { type: "textarea" },
          },
          defaultItemProps: { step: "One", title: "Title", body: "" },
        },
      },
      defaultProps: { heading: "Made to order", steps: [] },
      render: ({ heading, steps }) => (
        <section className="shell rule py-24 md:py-32">
          <h2 className="label label-wide">{heading}</h2>
          <ol className="mt-14 grid gap-12 md:grid-cols-4 md:gap-10">
            {(steps ?? []).map((item, i) => (
              <li key={i}>
                <p className="label label-mute">{item.step}</p>
                <h3 className="label mt-4">{item.title}</h3>
                <p className="copy mt-4 max-w-[30ch]">{item.body}</p>
              </li>
            ))}
          </ol>
        </section>
      ),
    },

    Cta: {
      label: "Request call to action",
      fields: {
        heading: { type: "text" },
        body: { type: "textarea" },
        buttonLabel: { type: "text" },
        buttonHref: { type: "text" },
      },
      defaultProps: {
        heading: "Commission a piece",
        body: "A request places nothing and commits you to nothing.",
        buttonLabel: "Begin a request",
        buttonHref: "/pages/made-to-order",
      },
      render: ({ heading, body, buttonLabel, buttonHref }) => (
        <section className="shell py-28 text-center md:py-40">
          <h2 className="label label-wide">{heading}</h2>
          <p className="copy mx-auto mt-8 max-w-[44ch]">{body}</p>
          <Link href={buttonHref} className="btn mt-10">
            {buttonLabel}
          </Link>
        </section>
      ),
    },

    Rule: {
      label: "Rule / space",
      fields: {
        space: {
          type: "select",
          options: [
            { label: "Small", value: "small" },
            { label: "Medium", value: "medium" },
            { label: "Large", value: "large" },
          ],
        },
      },
      defaultProps: { space: "medium" },
      render: ({ space }) => (
        <div
          className="shell"
          style={{ paddingBlock: space === "small" ? 24 : space === "large" ? 96 : 48 }}
        >
          <div className="rule" />
        </div>
      ),
    },
  },
};

export default config;
