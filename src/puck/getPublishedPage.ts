import { cacheTag } from "next/cache";
import type { Data } from "@measured/puck";
import { getPage } from "@/puck/store";

export async function getPublishedPuckPage(path: string): Promise<Data | null> {
  "use cache";
  cacheTag(`puck:${path}`);
  return getPage(path, "published");
}

export function puckMetadataFromData(data: Data | null): { title?: string; description?: string } {
  const props = data?.root?.props as { title?: string; description?: string } | undefined;
  return { title: props?.title, description: props?.description };
}
