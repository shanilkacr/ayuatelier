"use client";

import { Puck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import clientConfig from "@/puck/clientConfig";
import type { EditablePath } from "@/puck/paths";
import { editorFieldTypes } from "./fieldTypes";
import { blockIcon } from "./icons";
import { EditorShell } from "./Shell";

export function EditorClient({
  path,
  initialData,
  hasPublished,
}: {
  path: EditablePath;
  initialData: Data;
  hasPublished: boolean;
}) {
  return (
    <Puck
      config={clientConfig}
      data={initialData}
      overrides={{
        header: () => <></>,
        componentItem: ({ name, children }) => {
          const Icon = blockIcon(name);
          return (
            <span className="ayu-block-item">
              <Icon size={14} strokeWidth={1.5} aria-hidden />
              <span className="ayu-block-item-label">{children}</span>
            </span>
          );
        },
        fieldTypes: editorFieldTypes,
      }}
      iframe={{ enabled: true }}
    >
      <EditorShell path={path} hasPublished={hasPublished} />
    </Puck>
  );
}
