"use server";

import type { Data } from "@measured/puck";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { EDITABLE_PATHS, type EditablePath, editablePathToHref } from "@/puck/paths";
import {
  discardDraft,
  getPage,
  publishPage,
  savePageDraft,
  unpublishPage,
} from "@/puck/store";
import { getSeedData } from "@/puck/seedData";
import type { SiteChrome } from "@/content/siteChrome";
import { normalizeChrome } from "@/content/siteChrome";
import { publishChrome, saveChromeDraft } from "@/puck/store/chrome";

function assertEditablePath(path: string): EditablePath {
  if (!EDITABLE_PATHS.includes(path as EditablePath)) {
    throw new Error("This path is not editable.");
  }
  return path as EditablePath;
}

function assertPuckData(data: Data): void {
  if (!data || !Array.isArray(data.content)) {
    throw new Error("Invalid page data.");
  }
}

export async function saveDraftAction(
  path: string,
  data: Data,
  chrome?: SiteChrome,
): Promise<void> {
  await requireAdmin();
  const editable = assertEditablePath(path);
  assertPuckData(data);
  await savePageDraft(editable, data);
  if (chrome) await saveChromeDraft(normalizeChrome(chrome));
}

export async function publishPageAction(
  path: string,
  data: Data,
  chrome?: SiteChrome,
): Promise<void> {
  await requireAdmin();
  assertPuckData(data);
  const editable = assertEditablePath(path);
  await savePageDraft(editable, data);
  await publishPage(editable);
  if (chrome) {
    await saveChromeDraft(normalizeChrome(chrome));
    await publishChrome();
    revalidateTag("puck:chrome", "max");
    revalidatePath("/", "layout");
  }
  revalidateTag(`puck:${editable}`, "max");
  revalidatePath(editablePathToHref(editable));
}

export async function discardDraftAction(path: string): Promise<Data> {
  await requireAdmin();
  const editable = assertEditablePath(path);
  await discardDraft(editable);
  return (await getPage(editable, "published")) ?? getSeedData(editable);
}

export async function revertToOriginalAction(path: string): Promise<Data> {
  await requireAdmin();
  const editable = assertEditablePath(path);
  await unpublishPage(editable);
  revalidateTag(`puck:${editable}`, "max");
  revalidatePath(editablePathToHref(editable));
  return getSeedData(editable);
}
