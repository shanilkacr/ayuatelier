"use client";

import { useState } from "react";
import type { Product } from "@/lib/commerce/types";
import { BASKET_PIECES } from "@/content/basket";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The only transaction on the site in phase 1, kept to the essentials: which
 * piece, which colourway, what size, and how to reach you. Measurements and
 * dates are settled in the reply, which is the conversation this starts.
 *
 * Field names map onto a Shopify draft order in phase 2: line item from the
 * handle, colourway and size, customer from name and email, note from the
 * message.
 */
export function RequestForm({
  products,
  initialHandle,
}: {
  products: Product[];
  initialHandle?: string;
}) {
  const [piece, setPiece] = useState(
    BASKET_PIECES.find((p) => p.handle && p.handle === initialHandle)?.label ??
      BASKET_PIECES[0].label,
  );
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const basketPiece = BASKET_PIECES.find((p) => p.label === piece) ?? BASKET_PIECES[0];
  const product = basketPiece.handle
    ? products.find((p) => p.handle === basketPiece.handle)
    : undefined;
  const colourOption = product?.options.find((o) => o.name === "Colour");
  const sizeOption = product?.options.find((o) => o.name === "Size");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError(null);

    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Request failed");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rise max-w-[52ch]">
        <p className="label label-wide">Your request is with the studio</p>
        <p className="copy mt-6">
          We read every request ourselves. You will hear back within two working days with the
          cloth, the lead time and the price — and nothing is committed until you reply. Thank you
          for giving us the time to make it properly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <label className="flex flex-col gap-2">
        <span className="label label-mute">Piece</span>
        <select
          name="piece"
          className="field"
          value={piece}
          onChange={(e) => setPiece(e.target.value)}
          required
        >
          {BASKET_PIECES.map((p) => (
            <option key={p.label} value={p.label}>
              {p.label}
            </option>
          ))}
        </select>
      </label>

      {colourOption && (
        <label className="flex flex-col gap-2">
          <span className="label label-mute">Colourway</span>
          <select name="colourway" className="field" required>
            {colourOption.values.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="flex flex-col gap-2">
        <span className="label label-mute">Size</span>
        <select name="size" className="field" required>
          {(sizeOption?.values ?? ["Made to measure"]).map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="label label-mute">Name</span>
        <input name="name" className="field" required autoComplete="name" />
      </label>

      <label className="flex flex-col gap-2">
        <span className="label label-mute">Email</span>
        <input name="email" type="email" className="field" required autoComplete="email" />
      </label>

      <label className="flex flex-col gap-2">
        <span className="label label-mute">Anything we should know</span>
        <textarea name="notes" rows={3} className="field" />
      </label>

      {/* Quiet honeypot — bots fill it, people never see it. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="flex flex-col gap-5">
        <button type="submit" className="btn self-start" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send request"}
        </button>
        <p className="copy max-w-[52ch]">
          This commits you to nothing — we will write back within two working days with the cloth,
          the lead time and the price.
        </p>
        {status === "error" && (
          <p className="label" role="alert">
            {error} — or write to us directly at studio@ayu.lk.
          </p>
        )}
      </div>
    </form>
  );
}
