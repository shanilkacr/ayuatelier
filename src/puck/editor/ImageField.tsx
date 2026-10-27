"use client";

import { useState } from "react";
import { ImageLibraryModal } from "./ImageLibraryModal";
import { siteImagePreviewUrl } from "./siteImageLibrary";

function previewSrc(value: string): string {
  if (!value) return "";
  if (value.startsWith("http")) return value;
  return siteImagePreviewUrl(value);
}

export function ImageField({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (url: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="ayu-image-field">
      <span className="ayu-field-label">{label}</span>
      <button
        type="button"
        className="ayu-image-picker-trigger"
        onClick={() => setOpen(true)}
      >
        {value ? (
          <div className="ayu-image-preview">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewSrc(value)} alt="" />
          </div>
        ) : (
          <span className="ayu-image-picker-placeholder">Choose image</span>
        )}
        <span className="ayu-image-picker-action">{value ? "Change" : "Browse library"}</span>
      </button>
      {value && (
        <button
          type="button"
          className="ayu-btn-ghost ayu-image-remove"
          onClick={() => onChange("")}
        >
          Remove
        </button>
      )}
      {open && (
        <ImageLibraryModal
          onClose={() => setOpen(false)}
          onSelect={onChange}
        />
      )}
    </div>
  );
}
