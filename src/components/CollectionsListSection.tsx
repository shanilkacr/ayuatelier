import Link from "next/link";
import { getCommerce } from "@/lib/commerce";
import { homeCollectionsDefaults } from "@/content/pageDefaults";

export async function CollectionsListSection({
  heading = homeCollectionsDefaults.heading,
  buttonLabel = homeCollectionsDefaults.buttonLabel,
  buttonHref = homeCollectionsDefaults.buttonHref,
}: {
  heading?: string;
  buttonLabel?: string;
  buttonHref?: string;
}) {
  const collections = await getCommerce().getCollections();

  return (
    <section className="shell-grid py-24" data-reveal>
      <h2 className="label label-wide">{heading}</h2>
      <ul className="mt-10 flex flex-col">
        {collections.map((collection) => (
          <li key={collection.handle} className="border-b border-rule">
            <Link
              href={`/collections/${collection.handle}`}
              className="flex items-baseline justify-between py-5"
            >
              <span className="label">{collection.title}</span>
              <span className="label label-mute">
                {collection.productHandles.length} pieces
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link href={buttonHref} className="btn mt-12">
        {buttonLabel}
      </Link>
    </section>
  );
}
