import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCommerce } from "@/lib/commerce";
import { ProductGrid } from "@/components/ProductGrid";
import { PageHeading } from "@/components/PageHeading";

type Props = { params: Promise<{ handle: string }> };

export async function generateStaticParams() {
  const collections = await getCommerce().getCollections();
  return collections.map((c) => ({ handle: c.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const collection = await getCommerce().getCollection(handle);
  if (!collection) return {};
  return {
    title: collection.seo.title,
    description: collection.seo.description,
  };
}

export default async function CollectionPage({ params }: Props) {
  const { handle } = await params;
  const commerce = getCommerce();
  const collection = await commerce.getCollection(handle);
  if (!collection) notFound();

  const products = await commerce.getProducts({ collection: handle });

  return (
    <div className="py-16 md:py-20">
      <PageHeading title={collection.title} meta={`${products.length} pieces`} />

      <div className="mt-16 md:mt-20">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
