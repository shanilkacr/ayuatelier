"use client";

import { Render, type Data } from "@measured/puck";
import config from "@/puck/config";

/** Renders an editor-made page with the same blocks the editor offers. */
export function PuckPage({ data }: { data: Data }) {
  return <Render config={config} data={data} />;
}
