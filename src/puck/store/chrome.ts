import { promises as fs } from "node:fs";
import path from "node:path";
import { defaultChrome, normalizeChrome, type SiteChrome } from "@/content/siteChrome";
import { isSanityConfigured, getSanityClients } from "@/lib/sanity/client";

const FILE = path.join(process.cwd(), "src", "content", "puck-data", "chrome.json");
const SANITY_PATH = "__chrome";

type StoredChrome = {
  draft?: SiteChrome | null;
  published?: SiteChrome | null;
  updatedAt?: string;
  publishedAt?: string;
};

async function readFileStore(): Promise<StoredChrome | null> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return JSON.parse(raw) as StoredChrome;
  } catch {
    return null;
  }
}

async function writeFileStore(stored: StoredChrome): Promise<void> {
  if (process.env.VERCEL) {
    throw new Error(
      "This host cannot save page files. Set SANITY_PROJECT_ID, SANITY_API_READ_TOKEN, and SANITY_API_WRITE_TOKEN on Vercel, then redeploy.",
    );
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(stored, null, 2), "utf8");
}

async function readSanity(): Promise<{ id?: string; draft?: string | null; published?: string | null } | null> {
  const { read } = getSanityClients();
  return read.fetch(
    `*[_type == "puckPage" && path == $path][0]{ "id": _id, draft, published }`,
    { path: SANITY_PATH },
  );
}

export async function getChrome(kind: "draft" | "published"): Promise<SiteChrome> {
  if (isSanityConfigured()) {
    const doc = await readSanity();
    const raw = kind === "draft" ? doc?.draft : doc?.published;
    if (raw) {
      try {
        return normalizeChrome(JSON.parse(raw));
      } catch {
        return defaultChrome();
      }
    }
    if (kind === "draft" && doc?.published) {
      try {
        return normalizeChrome(JSON.parse(doc.published));
      } catch {
        return defaultChrome();
      }
    }
    return defaultChrome();
  }

  const stored = await readFileStore();
  const raw = kind === "draft" ? stored?.draft : stored?.published;
  if (raw) return normalizeChrome(raw);
  if (kind === "draft" && stored?.published) return normalizeChrome(stored.published);
  return defaultChrome();
}

export async function saveChromeDraft(chrome: SiteChrome): Promise<void> {
  const next = normalizeChrome(chrome);
  if (isSanityConfigured()) {
    const { write } = getSanityClients();
    const existing = await readSanity();
    const payload = {
      _type: "puckPage",
      path: SANITY_PATH,
      draft: JSON.stringify(next),
      updatedAt: new Date().toISOString(),
    };
    if (existing?.id) {
      await write.patch(existing.id).set(payload).commit();
      return;
    }
    await write.create({ ...payload, _id: "puckPage.chrome" });
    return;
  }

  const stored = (await readFileStore()) ?? {};
  stored.draft = next;
  stored.updatedAt = new Date().toISOString();
  await writeFileStore(stored);
}

export async function publishChrome(): Promise<void> {
  if (isSanityConfigured()) {
    const { write } = getSanityClients();
    const existing = await readSanity();
    if (!existing?.id || !existing.draft) throw new Error("No header draft to publish.");
    const now = new Date().toISOString();
    await write
      .patch(existing.id)
      .set({ published: existing.draft, publishedAt: now, updatedAt: now })
      .commit();
    return;
  }

  const stored = await readFileStore();
  if (!stored?.draft) throw new Error("No header draft to publish.");
  stored.published = stored.draft;
  stored.publishedAt = new Date().toISOString();
  stored.updatedAt = stored.publishedAt;
  await writeFileStore(stored);
}
