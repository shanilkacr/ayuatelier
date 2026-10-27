"use client";

import { useEffect, useState, useTransition } from "react";
import { Puck, usePuck } from "@measured/puck";
import {
  Monitor,
  Redo2,
  Smartphone,
  Tablet,
  Undo2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type { Data } from "@measured/puck";
import {
  EDITABLE_PATHS,
  editablePathLabel,
  editablePathToHref,
  type EditablePath,
} from "@/puck/paths";
import {
  discardDraftAction,
  publishPageAction,
  revertToOriginalAction,
  saveDraftAction,
} from "@/puck/actions";
import { ChromeFields, useChromeEditor } from "./chromeEditor";

const VIEWPORTS = [
  { id: "desktop", width: 1280, icon: Monitor },
  { id: "tablet", width: 768, icon: Tablet },
  { id: "mobile", width: 390, icon: Smartphone },
] as const;

function TopBar({
  path,
  hasPublished,
}: {
  path: EditablePath;
  hasPublished: boolean;
}) {
  const router = useRouter();
  const { appState, history, dispatch } = usePuck();
  const { chrome } = useChromeEditor();
  const [status, setStatus] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const viewportWidth = appState.ui.viewports.current.width;

  function setViewport(width: number) {
    dispatch({
      type: "setUi",
      ui: (ui) => ({
        viewports: {
          ...ui.viewports,
          current: { width, height: "auto" },
        },
      }),
    });
  }

  function persist(mode: "draft" | "publish") {
    startTransition(async () => {
      setStatus(mode === "draft" ? "Saving draft…" : "Publishing…");
      try {
        const data = appState.data;
        if (mode === "draft") {
          await saveDraftAction(path, data, chrome);
          setStatus("Draft saved.");
        } else {
          await publishPageAction(path, data, chrome);
          setStatus("Published.");
          router.refresh();
        }
      } catch (err) {
        setStatus(err instanceof Error ? err.message : "Save failed.");
      }
    });
  }

  function reset(mode: "discard" | "revert") {
    const question =
      mode === "discard"
        ? "Discard unsaved and draft changes on this page?"
        : "Remove all editor changes and restore the original live page?";
    if (!window.confirm(question)) return;

    startTransition(async () => {
      setStatus(mode === "discard" ? "Discarding…" : "Restoring original…");
      try {
        const data: Data =
          mode === "discard"
            ? await discardDraftAction(path)
            : await revertToOriginalAction(path);
        dispatch({ type: "setData", data });
        setStatus(mode === "discard" ? "Draft discarded." : "Original restored.");
        router.refresh();
      } catch (err) {
        setStatus(err instanceof Error ? err.message : "Reset failed.");
      }
    });
  }

  return (
    <header className="ayu-editor-topbar">
      <div className="ayu-editor-topbar-left">
        <select
          className="ayu-page-select"
          value={path}
          aria-label="Page"
          onChange={(e) => router.push(`/admin/edit/${e.target.value}`)}
        >
          {EDITABLE_PATHS.map((p) => (
            <option key={p} value={p}>
              {editablePathLabel(p)}
            </option>
          ))}
        </select>
        <span className={`ayu-badge ${hasPublished ? "is-live" : ""}`}>
          {hasPublished ? "Published" : "Draft only"}
        </span>
      </div>

      <div className="ayu-editor-topbar-center">
        <button
          type="button"
          className="ayu-icon-btn"
          disabled={!history.hasPast}
          title="Undo"
          onClick={() => history.back()}
        >
          <Undo2 size={14} />
        </button>
        <button
          type="button"
          className="ayu-icon-btn"
          disabled={!history.hasFuture}
          title="Redo"
          onClick={() => history.forward()}
        >
          <Redo2 size={14} />
        </button>
        <div style={{ width: 8 }} />
        {VIEWPORTS.map((vp) => (
          <button
            key={vp.id}
            type="button"
            className={`ayu-icon-btn ${viewportWidth === vp.width ? "is-active" : ""}`}
            title={vp.id}
            onClick={() => setViewport(vp.width)}
          >
            <vp.icon size={14} />
          </button>
        ))}
      </div>

      <div className="ayu-editor-topbar-right">
        {status && <span className="ayu-status">{status}</span>}
        <a
          href={editablePathToHref(path)}
          target="_blank"
          rel="noopener noreferrer"
          className="ayu-btn-secondary ayu-btn-link"
        >
          View page
        </a>
        <button
          type="button"
          className="ayu-btn-ghost"
          disabled={pending}
          onClick={() => reset("discard")}
        >
          Discard draft
        </button>
        <button
          type="button"
          className="ayu-btn-ghost"
          disabled={pending}
          onClick={() => reset("revert")}
        >
          Revert to original
        </button>
        <button
          type="button"
          className="ayu-btn-secondary"
          disabled={pending}
          onClick={() => persist("draft")}
        >
          Save draft
        </button>
        <button
          type="button"
          className="ayu-btn-primary"
          disabled={pending}
          onClick={() => persist("publish")}
        >
          Publish
        </button>
      </div>
    </header>
  );
}

function SyncChromeSelection() {
  const itemSelector = usePuck().appState.ui.itemSelector;
  const { setTarget } = useChromeEditor();

  useEffect(() => {
    if (itemSelector) setTarget(null);
  }, [itemSelector, setTarget]);

  return null;
}

function LeftPanel() {
  const [tab, setTab] = useState<"blocks" | "layers">("blocks");

  return (
    <aside className="ayu-panel">
      <div className="ayu-panel-tabs">
        <button
          type="button"
          className={`ayu-panel-tab ${tab === "blocks" ? "is-active" : ""}`}
          onClick={() => setTab("blocks")}
        >
          Blocks
        </button>
        <button
          type="button"
          className={`ayu-panel-tab ${tab === "layers" ? "is-active" : ""}`}
          onClick={() => setTab("layers")}
        >
          Layers
        </button>
      </div>
      <div className="ayu-panel-content">
        {tab === "blocks" ? <Puck.Components /> : <Puck.Outline />}
      </div>
    </aside>
  );
}

function Canvas() {
  const width = usePuck().appState.ui.viewports.current.width;

  return (
    <div className="ayu-canvas-wrap">
      <div className="ayu-device-frame" data-w={String(width)}>
        <Puck.Preview />
      </div>
    </div>
  );
}

export function EditorShell({
  path,
  hasPublished,
}: {
  path: EditablePath;
  hasPublished: boolean;
}) {
  const { target } = useChromeEditor();
  const title = target === "header" ? "Header" : target === "footer" ? "Footer" : "Properties";

  return (
    <div className="ayu-editor-shell">
      <SyncChromeSelection />
      <TopBar path={path} hasPublished={hasPublished} />
      <div className="ayu-editor-body">
        <LeftPanel />
        <Canvas />
        <aside className="ayu-panel ayu-panel-right">
          <div className="ayu-panel-tabs">
            <span className="ayu-panel-tab is-active" style={{ cursor: "default" }}>
              {title}
            </span>
          </div>
          <div className="ayu-panel-content">
            {target ? <ChromeFields /> : <Puck.Fields wrapFields />}
          </div>
        </aside>
      </div>
    </div>
  );
}
