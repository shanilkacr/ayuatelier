"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { listEditorImagesAction, uploadEditorImageAction } from "@/puck/imageActions";
import { getSiteLibraryImages, siteImagePreviewUrl } from "./siteImageLibrary";

type Tab = "library" | "upload";

type SanityItem = { id: string; url: string; label: string };

export function ImageLibraryModal({
  onClose,
  onSelect,
}: {
  onClose: () => void;
  onSelect: (url: string) => void;
}) {
  const [tab, setTab] = useState<Tab>("library");
  const [siteImages] = useState(() => getSiteLibraryImages());
  const [sanityImages, setSanityImages] = useState<SanityItem[]>([]);
  const [loadingLibrary, setLoadingLibrary] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pasteUrl, setPasteUrl] = useState("");
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    listEditorImagesAction()
      .then((imgs) => {
        if (!cancelled) setSanityImages(imgs);
      })
      .catch(() => {
        if (!cancelled) setSanityImages([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingLibrary(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const pick = useCallback(
    (url: string) => {
      onSelect(url);
      onClose();
    },
    [onSelect, onClose],
  );

  const uploadFile = useCallback(
    (file: File) => {
      setError(null);
      const fd = new FormData();
      fd.set("file", file);
      startTransition(async () => {
        try {
          const url = await uploadEditorImageAction(fd);
          setSanityImages((prev) => [
            { id: url, url, label: file.name },
            ...prev,
          ]);
          pick(url);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Upload failed.");
        }
      });
    },
    [pick],
  );

  const mount = document.querySelector(".ayu-editor") ?? document.body;

  return createPortal(
    <div
      className="ayu-media-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="ayu-media-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ayu-media-modal-title"
      >
        <div className="ayu-media-modal-header">
          <h2 id="ayu-media-modal-title" className="ayu-media-modal-title">
            Choose image
          </h2>
          <button type="button" className="ayu-icon-btn" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="ayu-media-modal-tabs">
          <button
            type="button"
            className={`ayu-panel-tab ${tab === "library" ? "is-active" : ""}`}
            onClick={() => setTab("library")}
          >
            Library
          </button>
          <button
            type="button"
            className={`ayu-panel-tab ${tab === "upload" ? "is-active" : ""}`}
            onClick={() => setTab("upload")}
          >
            Upload
          </button>
        </div>

        <div className="ayu-media-modal-body">
          {tab === "library" && (
            <>
              {loadingLibrary && (
                <p className="ayu-media-modal-hint">Loading uploads…</p>
              )}
              <section className="ayu-media-section">
                <h3 className="ayu-media-section-title">Site images</h3>
                <ImageGrid
                  items={siteImages.map((item) => ({
                    id: item.id,
                    url: item.url,
                    label: item.label,
                    preview: siteImagePreviewUrl(item.url),
                  }))}
                  onPick={pick}
                />
              </section>
              {sanityImages.length > 0 && (
                <section className="ayu-media-section">
                  <h3 className="ayu-media-section-title">Uploads</h3>
                  <ImageGrid
                    items={sanityImages.map((item) => ({
                      id: item.id,
                      url: item.url,
                      label: item.label,
                      preview: item.url,
                    }))}
                    onPick={pick}
                  />
                </section>
              )}
            </>
          )}

          {tab === "upload" && (
            <div className="ayu-media-upload">
              <button
                type="button"
                className="ayu-media-dropzone"
                disabled={pending}
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.add("is-drag");
                }}
                onDragLeave={(e) => {
                  e.currentTarget.classList.remove("is-drag");
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove("is-drag");
                  const file = e.dataTransfer.files?.[0];
                  if (file?.type.startsWith("image/")) uploadFile(file);
                }}
              >
                {pending ? "Uploading…" : "Drop an image here or click to browse"}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="ayu-file-input"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadFile(file);
                  e.target.value = "";
                }}
              />
              <label className="ayu-field-label" style={{ marginTop: 16 }}>
                Paste URL
              </label>
              <div className="ayu-media-paste-row">
                <input
                  type="url"
                  className="ayu-input"
                  placeholder="https://…"
                  value={pasteUrl}
                  onChange={(e) => setPasteUrl(e.target.value)}
                />
                <button
                  type="button"
                  className="ayu-btn-secondary"
                  disabled={!pasteUrl.trim()}
                  onClick={() => pick(pasteUrl.trim())}
                >
                  Use URL
                </button>
              </div>
              {error && <p className="ayu-field-error">{error}</p>}
            </div>
          )}
        </div>
      </div>
    </div>,
    mount,
  );
}

function ImageGrid({
  items,
  onPick,
}: {
  items: { id: string; url: string; label: string; preview: string }[];
  onPick: (url: string) => void;
}) {
  if (items.length === 0) {
    return <p className="ayu-media-modal-hint">No images in this section.</p>;
  }

  return (
    <ul className="ayu-media-grid">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className="ayu-media-grid-item"
            title={item.label}
            onClick={() => onPick(item.url)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.preview} alt="" />
            <span className="ayu-media-grid-label">{item.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
