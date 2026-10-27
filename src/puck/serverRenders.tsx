import Link from "next/link";
import type { Config } from "@measured/puck";
import { Hero } from "@/components/Hero";
import { BrandPoints } from "@/components/BrandPoints";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { CollectionsListSection } from "@/components/CollectionsListSection";
import { PageHero } from "@/components/PageHero";
import { ImageTextSection } from "@/components/ImageTextSection";
import { StepsSection } from "@/components/StepsSection";
import { StatementCta } from "@/components/StatementCta";
import { MadeToOrderRequestSection } from "@/components/MadeToOrderRequestSection";
import { Media } from "@/components/Media";
import {
  defaultBrandPoints,
  defaultHouseSections,
  defaultMadeToOrderRequest,
  homeHeroDefaults,
  houseHeroDefaults,
  madeToOrderHeroDefaults,
} from "@/content/pageDefaults";
import { resolvePuckImage } from "@/lib/puckImage";
import {
  madeToOrderPageHeroDefaults,
  puckComponentDefs,
  type PuckComponentMap,
} from "./blockDefs";

const RATIOS = { "16:9": 16 / 9, "4:5": 0.8, "1:1": 1 } as const;

export const serverRenders = {
  HomeHero: {
    ...puckComponentDefs.HomeHero,
    render: ({ leftImageUrl, leftImageAlt, rightImageUrl, rightImageAlt }) => (
      <Hero
        left={resolvePuckImage(leftImageUrl, leftImageAlt ?? "", homeHeroDefaults.left)}
        right={resolvePuckImage(rightImageUrl, rightImageAlt ?? "", homeHeroDefaults.right)}
      />
    ),
  },

  BrandPoints: {
    ...puckComponentDefs.BrandPoints,
    render: ({ points }) => (
      <BrandPoints
        points={(points ?? defaultBrandPoints).map((point, i) => ({
          title: point.title,
          body: point.body,
          note: point.note,
          linkLabel: point.linkLabel,
          linkHref: point.linkHref,
          image: resolvePuckImage(
            point.imageUrl,
            point.imageAlt ?? point.title,
            defaultBrandPoints[i]?.image ?? defaultBrandPoints[0].image,
          ),
        }))}
      />
    ),
  },

  FeaturedProducts: {
    ...puckComponentDefs.FeaturedProducts,
    render: (props) => <FeaturedProductsSection {...props} />,
  },

  CollectionsList: {
    ...puckComponentDefs.CollectionsList,
    render: (props) => <CollectionsListSection {...props} />,
  },

  PageHero: {
    ...puckComponentDefs.PageHero,
    render: ({ title, meta, imageUrl, imageAlt }) => {
      const fallback =
        title === madeToOrderPageHeroDefaults.title
          ? madeToOrderHeroDefaults.image
          : houseHeroDefaults.image;
      return (
        <PageHero
          title={title}
          meta={meta}
          image={resolvePuckImage(imageUrl, imageAlt ?? title, fallback)}
        />
      );
    },
  },

  ImageText: {
    ...puckComponentDefs.ImageText,
    render: ({ title, body, imageUrl, imageAlt, imageSide }) => {
      const fallback =
        defaultHouseSections.find((s) => s.title === title)?.image ??
        defaultHouseSections[0].image;
      return (
        <ImageTextSection
          title={title}
          body={body.split(/\n\n+/).filter(Boolean)}
          image={resolvePuckImage(imageUrl, imageAlt ?? title, fallback)}
          imageSide={imageSide}
        />
      );
    },
  },

  Steps: {
    ...puckComponentDefs.Steps,
    render: (props) => <StepsSection heading={props.heading} steps={props.steps ?? []} />,
  },

  StatementCta: {
    ...puckComponentDefs.StatementCta,
    render: (props) => <StatementCta {...props} />,
  },

  RequestSection: {
    ...puckComponentDefs.RequestSection,
    render: ({ heading, intro, imageUrl, imageAlt }) => (
      <MadeToOrderRequestSection
        heading={heading}
        intro={intro}
        image={resolvePuckImage(
          imageUrl,
          imageAlt ?? heading,
          defaultMadeToOrderRequest.image,
        )}
      />
    ),
  },

  Statement: {
    ...puckComponentDefs.Statement,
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
    ...puckComponentDefs.EditorialPair,
    render: ({
      heading,
      subheading,
      body,
      notes,
      imageUrl,
      linkLabel,
      linkHref,
      imageSide,
    }) => (
      <section className="shell grid gap-10 py-28 md:grid-cols-2 md:gap-20 md:py-40">
        <div className={imageSide === "right" ? "md:order-2" : ""}>
          <Media
            image={resolvePuckImage(imageUrl, heading, { url: null, altText: heading })}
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
                <li key={note} className="label label-mute">{note}</li>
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

  LayoutHero: {
    ...puckComponentDefs.LayoutHero,
    render: ({ caption, ratio, imageUrl }) => (
      <section>
        <Media
          image={resolvePuckImage(imageUrl, caption, { url: null, altText: caption })}
          ratio={RATIOS[ratio]}
          sizes="100vw"
          caption={caption}
        />
      </section>
    ),
  },

  Cta: {
    ...puckComponentDefs.Cta,
    render: ({ heading, body, buttonLabel, buttonHref }) => (
      <section className="shell py-28 text-center md:py-40">
        <h2 className="label label-wide">{heading}</h2>
        <p className="copy mx-auto mt-8 max-w-[44ch]">{body}</p>
        <Link href={buttonHref} className="btn mt-10">{buttonLabel}</Link>
      </section>
    ),
  },

  Rule: {
    ...puckComponentDefs.Rule,
    render: ({ space }) => (
      <div
        className="shell"
        style={{ paddingBlock: space === "small" ? 24 : space === "large" ? 96 : 48 }}
      >
        <div className="rule" />
      </div>
    ),
  },
} as Config<PuckComponentMap>["components"];
