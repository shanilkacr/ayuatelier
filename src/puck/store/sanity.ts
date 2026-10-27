import type { Data } from "@measured/puck";
import { getSanityClients } from "@/lib/sanity/client";

type PuckPageDoc = {
  _id: string;
  draft?: string | null;
  published?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
};

function parseData(raw: string | null | undefined): Data | null {
  if (!raw?.trim()) return null;
  try {
    return JSON.parse(raw) as Data;
  } catch {
    return null;
  }
}

async function fetchDoc(pagePath: string): Promise<PuckPageDoc | null> {
  const { read } = getSanityClients();
  return read.fetch<PuckPageDoc | null>(
    `*[_type == "puckPage" && path == $path][0]{
      _id,
      draft,
      published,
      updatedAt,
      publishedAt
    }`,
    { path: pagePath },
  );
}

export async function sanityGetPage(
  pagePath: string,
  kind: "draft" | "published",
): Promise<Data | null> {
  const doc = await fetchDoc(pagePath);
  if (!doc) return null;
  return parseData(kind === "draft" ? doc.draft : doc.published);
}

export async function sanitySaveDraft(pagePath: string, data: Data): Promise<void> {
  const { write } = getSanityClients();
  const existing = await fetchDoc(pagePath);
  const now = new Date().toISOString();
  const payload = {
    _type: "puckPage",
    path: pagePath,
    draft: JSON.stringify(data),
    updatedAt: now,
  };

  if (existing?._id) {
    await write.patch(existing._id).set(payload).commit();
    return;
  }

  await write.create({
    ...payload,
    _id: `puckPage.${pathToId(pagePath)}`,
  });
}

export async function sanityPublish(pagePath: string): Promise<void> {
  const { write } = getSanityClients();
  const doc = await fetchDoc(pagePath);
  if (!doc?._id || !doc.draft) throw new Error("No draft to publish.");

  const now = new Date().toISOString();
  await write
    .patch(doc._id)
    .set({
      published: doc.draft,
      publishedAt: now,
      updatedAt: now,
    })
    .commit();
}

export async function sanityDiscardDraft(pagePath: string): Promise<void> {
  const doc = await fetchDoc(pagePath);
  if (!doc?._id) return;
  await getSanityClients().write.patch(doc._id).unset(["draft"]).commit();
}

export async function sanityUnpublish(pagePath: string): Promise<void> {
  const doc = await fetchDoc(pagePath);
  if (!doc?._id) return;
  await getSanityClients().write.delete(doc._id);
}

export async function sanityPageStatus(pagePath: string) {
  const doc = await fetchDoc(pagePath);
  return {
    hasDraft: Boolean(doc?.draft),
    hasPublished: Boolean(doc?.published),
    updatedAt: doc?.updatedAt ?? undefined,
    publishedAt: doc?.publishedAt ?? undefined,
  };
}

function pathToId(pagePath: string): string {
  return pagePath === "" ? "home" : pagePath.replace(/\//g, "-");
}
