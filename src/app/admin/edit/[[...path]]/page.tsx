import { connection } from "next/server";

export const instant = false;
import { notFound } from "next/navigation";
import { EditorClient } from "@/puck/editor/EditorClient";
import { normalizeEditablePath } from "@/puck/paths";
import { getPage, getPageStatus } from "@/puck/store";
import { getChrome } from "@/puck/store/chrome";
import { getSeedData } from "@/puck/seedData";

export default async function AdminEditPage({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  await connection();
  const { path: segments } = await params;
  const editablePath = normalizeEditablePath(segments);
  if (editablePath === null) notFound();

  const [draft, published, status, initialChrome] = await Promise.all([
    getPage(editablePath, "draft"),
    getPage(editablePath, "published"),
    getPageStatus(editablePath),
    getChrome("draft"),
  ]);

  const initialData = draft ?? published ?? getSeedData(editablePath);

  return (
    <EditorClient
      key={editablePath}
      path={editablePath}
      initialData={initialData}
      hasPublished={status.hasPublished}
      initialChrome={initialChrome}
    />
  );
}
