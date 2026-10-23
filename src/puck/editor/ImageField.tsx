"use client";

import { useRef, useState, useTransition } from "react";
import { uploadEditorImageAction } from "@/puck/imageActions";

export function ImageField({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (url: string) => void;
  label: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="ayu-image-field">
      <span className="ayu-field-label">{label}</span>
      {value && (
        <div className="ayu-image-preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" />
        </div>
      )}
      <input
        type="url"
        value={value}
        placeholder="Image URL"
        onChange={(e) => onChange(e.target.value)}
        className="ayu-input"
      />
      <div className="ayu-image-actions">
        <button
          type="button"
          className="ayu-btn-secondary"
          disabled={pending}
          onClick={() => inputRef.current?.click()}
        >
          {pending ? "Uploading…" : "Upload to Sanity"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setError(null);
            const fd = new FormData();
            fd.set("file", file);
            startTransition(async () => {
              try {
                const url = await uploadEditorImageAction(fd);
                onChange(url);
              } catch (err) {
                setError(err instanceof Error ? err.message : "Upload failed.");
              }
            });
          }}
        />
      </div>
      {error && <p className="ayu-field-error">{error}</p>}
    </div>
  );
}
