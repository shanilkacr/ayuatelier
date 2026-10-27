"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { isSanityConfigured, getSanityClients } from "@/lib/sanity/client";

export type EditorSanityImage = {
  id: string;
  url: string;
  label: string;
};

export async function listEditorImagesAction(): Promise<EditorSanityImage[]> {
  await requireAdmin();

  if (!isSanityConfigured()) {
    return [];
  }

  const { read } = getSanityClients();
  const rows = await read.fetch<
    { _id: string; url: string | null; originalFilename?: string | null }[]
  >(
    `*[_type == "sanity.imageAsset"] | order(_createdAt desc)[0...200]{
      _id,
      url,
      originalFilename
    }`,
  );

  return rows
    .filter((row) => row.url)
    .map((row) => ({
      id: row._id,
      url: row.url!,
      label: row.originalFilename?.trim() || "Uploaded image",
    }));
}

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
