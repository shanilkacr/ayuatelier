import { promises as fs } from "node:fs";
import path from "node:path";
import type { Data } from "@measured/puck";

const DIR = path.join(process.cwd(), "src", "content", "puck-data");
const LEGACY_DIR = path.join(process.cwd(), "src", "content", "puck");

type StoredPage = {
  draft?: Data | null;
  published?: Data | null;
  updatedAt?: string;
  publishedAt?: string;
};

function pathToKey(pagePath: string): string {
  return pagePath === "" ? "home" : pagePath.replace(/\//g, "--");
}

function filePath(pagePath: string): string {
  return path.join(DIR, `${pathToKey(pagePath)}.json`);
}

async function readStored(pagePath: string): Promise<StoredPage | null> {
  try {
    const raw = await fs.readFile(filePath(pagePath), "utf8");
    return JSON.parse(raw) as StoredPage;
  } catch {
    return null;
  }
}

/** Legacy slug files from phase 1 (published only). */
async function readLegacySlug(slug: string): Promise<Data | null> {
  try {
    const raw = await fs.readFile(path.join(LEGACY_DIR, `${slug}.json`), "utf8");
    return JSON.parse(raw) as Data;
  } catch {
    return null;
  }
}

export async function fileGetPage(
  pagePath: string,
  kind: "draft" | "published",
): Promise<Data | null> {
  const stored = await readStored(pagePath);
  if (stored) {
    const data = kind === "draft" ? stored.draft : stored.published;
    return data ?? null;
  }

  if (kind === "published" && pagePath.startsWith("pages/")) {
    const slug = pagePath.replace(/^pages\//, "");
    return readLegacySlug(slug);
  }

  return null;
}

function assertWritableStore(): void {
  if (process.env.VERCEL) {
    throw new Error(
      "This host cannot save page files. Set SANITY_PROJECT_ID, SANITY_API_READ_TOKEN, and SANITY_API_WRITE_TOKEN on Vercel, then redeploy.",
    );
  }
}

export async function fileSaveDraft(pagePath: string, data: Data): Promise<void> {
  assertWritableStore();
  if (!/^[\w/-]*$/.test(pagePath)) throw new Error("Invalid path.");
  const stored = (await readStored(pagePath)) ?? {};
  stored.draft = data;
  stored.updatedAt = new Date().toISOString();
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(filePath(pagePath), JSON.stringify(stored, null, 2), "utf8");
}

export async function filePublish(pagePath: string): Promise<void> {
  assertWritableStore();
  const stored = (await readStored(pagePath)) ?? {};
  if (!stored.draft) throw new Error("No draft to publish.");
  stored.published = stored.draft;
  stored.publishedAt = new Date().toISOString();
  stored.updatedAt = stored.publishedAt;
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(filePath(pagePath), JSON.stringify(stored, null, 2), "utf8");
}

async function writeOrRemove(pagePath: string, stored: StoredPage): Promise<void> {
  assertWritableStore();
  if (!stored.draft && !stored.published) {
    await fs.rm(filePath(pagePath), { force: true });
    return;
  }
  await fs.writeFile(filePath(pagePath), JSON.stringify(stored, null, 2), "utf8");
}

export async function fileDiscardDraft(pagePath: string): Promise<void> {
  const stored = await readStored(pagePath);
  if (!stored) return;
  delete stored.draft;
  await writeOrRemove(pagePath, stored);
}

export async function fileUnpublish(pagePath: string): Promise<void> {
  const stored = await readStored(pagePath);
  if (!stored) return;
  delete stored.published;
  delete stored.publishedAt;
  delete stored.draft;
  await writeOrRemove(pagePath, stored);
}

export async function listLegacyPuckSlugs(): Promise<string[]> {
  try {
    const entries = await fs.readdir(LEGACY_DIR);
    return entries.filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
  } catch {
    return [];
  }
}

export async function filePageStatus(pagePath: string): Promise<{
  hasDraft: boolean;
  hasPublished: boolean;
  updatedAt?: string;
  publishedAt?: string;
}> {
  const stored = await readStored(pagePath);
  const legacy =
    !stored?.published && pagePath.startsWith("pages/")
      ? await readLegacySlug(pagePath.replace(/^pages\//, ""))
      : null;

  return {
    hasDraft: Boolean(stored?.draft),
    hasPublished: Boolean(stored?.published ?? legacy),
    updatedAt: stored?.updatedAt,
    publishedAt: stored?.publishedAt,
  };
}
