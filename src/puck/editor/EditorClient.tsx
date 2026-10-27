"use client";

import { useEffect } from "react";
import { Puck, usePuck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import type { SiteChrome } from "@/content/siteChrome";
import clientConfig from "@/puck/clientConfig";
import type { EditablePath } from "@/puck/paths";
import { editablePathToHref } from "@/puck/paths";
import { ChromeEditorProvider, useChromeEditor } from "./chromeEditor";
import { editorFieldTypes } from "./fieldTypes";
import { blockIcon } from "./icons";
import { EditorShell } from "./Shell";

function PreviewFrame({
  path,
  children,
  frameDocument,
}: {
  path: EditablePath;
  children: React.ReactNode;
  frameDocument?: Document;
}) {
  const { chrome, target, setTarget } = useChromeEditor();
  const dispatch = usePuck().dispatch;

  function pick(next: "header" | "footer") {
    setTarget(next);
    dispatch({ type: "setUi", ui: { itemSelector: null } });
  }

  useEffect(() => {
    const doc = frameDocument;
    if (!doc) return;
    const style = doc.createElement("style");
    style.setAttribute("data-ayu-preview", "");
    style.textContent = [
      "html, body, #frame-root { height: 100%; }",
      "body { margin: 0; overflow: auto; }",
      "#frame-root { min-height: 100%; display: flex; flex-direction: column; }",
    ].join("");
    doc.head.append(style);
    return () => style.remove();
  }, [frameDocument]);

  return (
    <div className="ayu-preview-page">
      <div
        className={`ayu-preview-chrome ${target === "header" ? "is-selected" : ""}`}
        onClick={() => pick("header")}
      >
        <Header pathnameOverride={editablePathToHref(path)} chrome={chrome} />
      </div>
      <div className="ayu-preview-main">{children}</div>
      <div
        className={`ayu-preview-chrome ayu-preview-footer ${target === "footer" ? "is-selected" : ""}`}
        onClick={() => pick("footer")}
      >
        <Footer chrome={chrome} />
      </div>
    </div>
  );
}

export function EditorClient({
  path,
  initialData,
  hasPublished,
  initialChrome,
}: {
  path: EditablePath;
  initialData: Data;
  hasPublished: boolean;
  initialChrome: SiteChrome;
}) {
  return (
    <ChromeEditorProvider initial={initialChrome}>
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
        iframe: ({ children, document: frameDocument }) => (
          <PreviewFrame path={path} frameDocument={frameDocument}>
            {children}
          </PreviewFrame>
        ),
      }}
      iframe={{ enabled: true }}
    >
      <EditorShell path={path} hasPublished={hasPublished} />
    </Puck>
    </ChromeEditorProvider>
  );
}
