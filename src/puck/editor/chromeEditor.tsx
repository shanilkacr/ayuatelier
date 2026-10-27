"use client";

import { createContext, useContext, useState } from "react";
import type { ChromeLink, SiteChrome } from "@/content/siteChrome";
import { ImageField } from "./ImageField";

export type ChromeTarget = "header" | "footer" | null;

type ChromeEditorValue = {
  chrome: SiteChrome;
  setChrome: (chrome: SiteChrome) => void;
  target: ChromeTarget;
  setTarget: (target: ChromeTarget) => void;
};

const ChromeEditorContext = createContext<ChromeEditorValue | null>(null);

export function ChromeEditorProvider({
  initial,
  children,
}: {
  initial: SiteChrome;
  children: React.ReactNode;
}) {
  const [chrome, setChrome] = useState(initial);
  const [target, setTarget] = useState<ChromeTarget>(null);

  return (
    <ChromeEditorContext.Provider value={{ chrome, setChrome, target, setTarget }}>
      {children}
    </ChromeEditorContext.Provider>
  );
}

export function useChromeEditor(): ChromeEditorValue {
  const value = useContext(ChromeEditorContext);
  if (!value) throw new Error("Chrome editor is only available inside the page editor.");
  return value;
}

function LinkList({
  label,
  items,
  onChange,
}: {
  label: string;
  items: ChromeLink[];
  onChange: (items: ChromeLink[]) => void;
}) {
  function update(index: number, patch: Partial<ChromeLink>) {
    onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  return (
    <div className="ayu-link-list">
      <span className="ayu-field-label">{label}</span>
      {items.map((item, index) => (
        <div key={`${label}-${index}`} className="ayu-link-row">
          <input
            className="ayu-input"
            value={item.label}
            aria-label="Link text"
            placeholder="Link text"
            onChange={(e) => update(index, { label: e.target.value })}
          />
          <input
            className="ayu-input"
            value={item.href}
            aria-label="Link URL"
            placeholder="/path or https://"
            onChange={(e) => update(index, { href: e.target.value })}
          />
          <button
            type="button"
            className="ayu-btn-ghost"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="ayu-btn-secondary"
        onClick={() => onChange([...items, { label: "New link", href: "/" }])}
      >
        Add link
      </button>
    </div>
  );
}

export function ChromeFields() {
  const { chrome, setChrome, target } = useChromeEditor();
  if (!target) return null;

  if (target === "header") {
    return (
      <div className="ayu-chrome-fields">
        <p className="ayu-chrome-note">Shown on every page. Save or publish to keep it.</p>
        <ImageField
          label="Logo"
          value={chrome.headerLogoUrl}
          onChange={(headerLogoUrl) => setChrome({ ...chrome, headerLogoUrl })}
        />
        <label className="ayu-field-label">
          Logo text
          <input
            className="ayu-input"
            value={chrome.headerLogoText}
            onChange={(e) => setChrome({ ...chrome, headerLogoText: e.target.value })}
          />
        </label>
        <LinkList
          label="Links"
          items={chrome.nav}
          onChange={(nav) => setChrome({ ...chrome, nav })}
        />
      </div>
    );
  }

  return (
    <div className="ayu-chrome-fields">
      <p className="ayu-chrome-note">Shown on every page. Save or publish to keep it.</p>
      <ImageField
        label="Logo"
        value={chrome.footerLogoUrl}
        onChange={(footerLogoUrl) => setChrome({ ...chrome, footerLogoUrl })}
      />
        <label className="ayu-field-label">
          Logo text
          <input
            className="ayu-input"
            value={chrome.footerLogoText}
            onChange={(e) => setChrome({ ...chrome, footerLogoText: e.target.value })}
          />
        </label>
        <label className="ayu-field-label">
          Tagline
          <textarea
            className="ayu-input"
            rows={3}
            value={chrome.footerTagline}
            onChange={(e) => setChrome({ ...chrome, footerTagline: e.target.value })}
          />
        </label>
        <LinkList
        label="Links"
        items={chrome.footerPrimary}
        onChange={(footerPrimary) => setChrome({ ...chrome, footerPrimary })}
      />
      <LinkList
        label="More links"
        items={chrome.footerSecondary}
        onChange={(footerSecondary) => setChrome({ ...chrome, footerSecondary })}
      />
    </div>
  );
}
