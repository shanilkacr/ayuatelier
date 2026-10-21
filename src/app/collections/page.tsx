import Link from "next/link";
import type { Metadata } from "next";
import { getCommerce } from "@/lib/commerce";
import { Media } from "@/components/Media";
import { PageHeading } from "@/components/PageHeading";
import { editorialImage } from "@/content/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Every piece AYU makes, by category. Made to order in Sri Lanka.",
};

export default async function CollectionsPage() {
  const collections = await getCommerce().getCollections();

  return (
    <div className="py-16 md:py-20">
      <PageHeading title="Collections" />

      <div className="shell-grid mt-16 grid grid-cols-2 gap-x-2 gap-y-14 md:mt-20 md:grid-cols-3">
        <Link href="/collections/all" className="group" data-reveal>
          <Media
            image={editorialImage("collection-all", "Wardrobe")}
            ratio={2 / 3}
            sizes="(max-width: 768px) 50vw, 33vw"
            className="transition-opacity duration-700 group-hover:opacity-85"
          />
          <h2 className="label mt-5 text-center">Wardrobe</h2>
        </Link>

        {collections.map((collection) => (
          <Link
            key={collection.handle}
            href={`/collections/${collection.handle}`}
            className="group"
            data-reveal
          >
            <Media
              image={collection.image}
              ratio={2 / 3}
              sizes="(max-width: 768px) 50vw, 33vw"
              caption={collection.title}
              className="transition-opacity duration-700 group-hover:opacity-85"
            />
            <h2 className="label mt-5 text-center">{collection.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
