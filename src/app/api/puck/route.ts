import { NextResponse } from "next/server";
import type { Data } from "@measured/puck";
import { writePuckPage } from "@/puck/store";

/** Dev-only writer for the visual editor. Never enabled in production. */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available." }, { status: 404 });
  }

  const { slug, data } = (await request.json()) as { slug: string; data: Data };

  try {
    await writePuckPage(slug, data);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Save failed." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
