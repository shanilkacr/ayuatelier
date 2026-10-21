import { promises as fs } from "node:fs";
import path from "node:path";
import type { Data } from "@measured/puck";

/**
 * Phase 1 storage for editor-made pages: a JSON file per page, committed to
 * the repo and prerendered at build. Phase 2 replaces these two functions
 * with Sanity reads/writes — nothing else in the app touches Puck data.
 */

const DIR = path.join(process.cwd(), "src", "content", "puck");

export async function readPuckPage(slug: string): Promise<Data | null> {
  try {
    const file = await fs.readFile(path.join(DIR, `${slug}.json`), "utf8");
    return JSON.parse(file) as Data;
  } catch {
    return null;
  }
}

export async function listPuckPages(): Promise<string[]> {
  try {
    const entries = await fs.readdir(DIR);
    return entries.filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
  } catch {
    return [];
  }
}

export async function writePuckPage(slug: string, data: Data): Promise<void> {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid slug.");
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(path.join(DIR, `${slug}.json`), JSON.stringify(data, null, 2), "utf8");
}
