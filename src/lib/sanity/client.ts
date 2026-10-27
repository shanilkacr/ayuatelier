import { createClient, type SanityClient } from "next-sanity";

let readClient: SanityClient | null = null;
let writeClient: SanityClient | null = null;

function projectId(): string {
  const id = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
  if (!id) throw new Error("SANITY_PROJECT_ID is not set.");
  return id;
}

function dataset(): string {
  return process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
}

export function isSanityConfigured(): boolean {
  return Boolean(
    (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID) &&
      process.env.SANITY_API_READ_TOKEN &&
      process.env.SANITY_API_WRITE_TOKEN,
  );
}

export function getSanityClients(): { read: SanityClient; write: SanityClient } {
  if (!isSanityConfigured()) {
    throw new Error("Sanity is not configured.");
  }

  if (!readClient) {
    readClient = createClient({
      projectId: projectId(),
      dataset: dataset(),
      apiVersion: "2024-01-01",
      useCdn: false,
      token: process.env.SANITY_API_READ_TOKEN,
    });
  }

  if (!writeClient) {
    writeClient = createClient({
      projectId: projectId(),
      dataset: dataset(),
      apiVersion: "2024-01-01",
      useCdn: false,
      token: process.env.SANITY_API_WRITE_TOKEN,
    });
  }

  return { read: readClient, write: writeClient };
}
