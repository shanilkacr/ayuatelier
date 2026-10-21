import { notFound } from "next/navigation";
import { readPuckPage } from "@/puck/store";
import { EditorClient } from "./EditorClient";

/**
 * Visual editor, development only.
 *
 * Open /editor/<slug> (e.g. /editor/lookbook) and compose a page from AYU
 * blocks. Saving writes src/content/puck/<slug>.json, which you commit; the
 * page is then prerendered at /pages/<slug>. In production this route 404s —
 * in phase 2 the same editor is mounted inside Sanity with its own auth.
 */
export default async function EditorPage({ params }: { params: Promise<{ slug: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();

  const { slug } = await params;
  const data = await readPuckPage(slug);

  return <EditorClient slug={slug} initialData={data} />;
}
