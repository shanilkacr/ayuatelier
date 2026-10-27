import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCommerce } from "@/lib/commerce";
import { listPuckPages, readPuckPage } from "@/puck/store";
import { PuckServerRender } from "@/puck/PuckServerRender";
import { Media } from "@/components/Media";
import { PageHeading } from "@/components/PageHeading";
import { editorialImage } from "@/content/products";
import imageIndex from "@/content/images.json";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const [pages, puckSlugs] = await Promise.all([getCommerce().getPages(), listPuckPages()]);
  const slugs = new Set([...pages.map((p) => p.handle), ...puckSlugs]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCommerce().getPage(slug);
  if (page) return { title: page.seo.title, description: page.seo.description };

  const puck = await readPuckPage(slug);
  const title = (puck?.root?.props as { title?: string } | undefined)?.title;
  return title ? { title } : {};
}

export default async function EditorialPage({ params }: Props) {
  const { slug } = await params;
  const page = await getCommerce().getPage(slug);

  // Editor-made pages win where they exist; everything else is editorial HTML.
  if (!page) {
    const puck = await readPuckPage(slug);
    if (!puck) notFound();
    return <PuckServerRender data={puck} />;
  }

  const banner =
    slug in imageIndex.editorial
      ? editorialImage(slug as keyof typeof imageIndex.editorial, page.title)
      : null;

  return (
    <article className="py-16 text-center md:py-20">
      <PageHeading title={page.title} />

      {banner && (
        <div className="shell-grid mt-16 md:mt-20" data-reveal>
          <Media image={banner} ratio={3 / 2} sizes="100vw" />
        </div>
      )}

      <div
data-reveal
        className="prose-ayu copy shell mx-auto mt-16 max-w-[58ch] md:mt-20"
        dangerouslySetInnerHTML={{ __html: page.bodyHtml }}
      />
    </article>
  );
}
