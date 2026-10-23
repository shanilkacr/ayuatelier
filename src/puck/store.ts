import type { Data } from "@measured/puck";
import { isSanityConfigured } from "@/lib/sanity/client";
import * as files from "@/puck/store/files";
import * as sanity from "@/puck/store/sanity";

export type PageKind = "draft" | "published";

export async function getPage(pagePath: string, kind: PageKind): Promise<Data | null> {
  if (isSanityConfigured()) {
    return sanity.sanityGetPage(pagePath, kind);
  }
  return files.fileGetPage(pagePath, kind);
}

export async function savePageDraft(pagePath: string, data: Data): Promise<void> {
  if (isSanityConfigured()) {
    await sanity.sanitySaveDraft(pagePath, data);
    return;
  }
  await files.fileSaveDraft(pagePath, data);
}

export async function publishPage(pagePath: string): Promise<void> {
  if (isSanityConfigured()) {
    await sanity.sanityPublish(pagePath);
    return;
  }
  await files.filePublish(pagePath);
}

export async function discardDraft(pagePath: string): Promise<void> {
  if (isSanityConfigured()) return sanity.sanityDiscardDraft(pagePath);
  return files.fileDiscardDraft(pagePath);
}

/** Removes the page's Puck data entirely, so the hardcoded page renders again. */
export async function unpublishPage(pagePath: string): Promise<void> {
  if (isSanityConfigured()) return sanity.sanityUnpublish(pagePath);
  return files.fileUnpublish(pagePath);
}

export async function getPageStatus(pagePath: string) {
  if (isSanityConfigured()) {
    return sanity.sanityPageStatus(pagePath);
  }
  return files.filePageStatus(pagePath);
}

/** @deprecated Use getPage(path, "published") */
export async function readPuckPage(slug: string): Promise<Data | null> {
  return getPage(`pages/${slug}`, "published");
}

export async function listPuckPages(): Promise<string[]> {
  return files.listLegacyPuckSlugs();
}
