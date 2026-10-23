"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { isSanityConfigured, getSanityClients } from "@/lib/sanity/client";

export async function uploadEditorImageAction(formData: FormData): Promise<string> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Choose an image file.");
  }

  if (!isSanityConfigured()) {
    throw new Error("Sanity is not configured. Paste an image URL instead.");
  }

  const { write } = getSanityClients();
  const buffer = Buffer.from(await file.arrayBuffer());
  const asset = await write.assets.upload("image", buffer, {
    filename: file.name,
    contentType: file.type || "image/jpeg",
  });

  const url = asset.url;
  if (!url) throw new Error("Upload succeeded but no URL was returned.");
  return url;
}
