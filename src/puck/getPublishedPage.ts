import { cacheTag } from "next/cache";
import type { Data } from "@measured/puck";
import type { SiteChrome } from "@/content/siteChrome";
import { getPage } from "@/puck/store";
import { getChrome } from "@/puck/store/chrome";

export async function getPublishedPuckPage(path: string): Promise<Data | null> {
  "use cache";
  cacheTag(`puck:${path}`);
  return getPage(path, "published");
}

export async function getPublishedChrome(): Promise<SiteChrome> {
  "use cache";
  cacheTag("puck:chrome");
  return getChrome("published");
}

export function puckMetadataFromData(data: Data | null): { title?: string; description?: string } {
  const props = data?.root?.props as { title?: string; description?: string } | undefined;
  return { title: props?.title, description: props?.description };
}
