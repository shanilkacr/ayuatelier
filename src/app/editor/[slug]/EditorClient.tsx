"use client";

import { useState } from "react";
import { Puck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import config from "@/puck/config";

const EMPTY: Data = { content: [], root: { props: { title: "" } } };

export function EditorClient({ slug, initialData }: { slug: string; initialData: Data | null }) {
  const [status, setStatus] = useState<string | null>(null);

  async function publish(data: Data) {
    setStatus("Saving");
    const res = await fetch("/api/puck", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, data }),
    });
    setStatus(res.ok ? `Saved to src/content/puck/${slug}.json` : "Save failed");
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "var(--paper)" }}>
      {status && (
        <p className="label" style={{ position: "fixed", bottom: 16, left: 16, zIndex: 200 }}>
          {status}
        </p>
      )}
      <Puck config={config} data={initialData ?? EMPTY} onPublish={publish} />
    </div>
  );
}
