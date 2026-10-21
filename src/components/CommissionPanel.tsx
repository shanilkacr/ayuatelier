"use client";

import { useEffect, useRef, useState } from "react";
import { RequestForm } from "./RequestForm";
import type { Product } from "@/lib/commerce/types";

/**
 * The one call to action on a product page. It opens the basket from the
 * left with the piece already chosen, so nobody is sent off to another page
 * to commission something. Asking for a piece and basketing it are the same
 * act here, which is why the panel and /cart hold the same form.
 */
export function CommissionPanel({
  product,
  products,
}: {
  product: Product;
  products: Product[];
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    window.__lenis?.stop();
    panelRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn mt-12">
        Commission this piece
      </button>

      <div
        className={`panel-scrim ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Commission the ${product.title}`}
        tabIndex={-1}
        inert={!open}
        className={`panel ${open ? "is-open" : ""}`}
      >
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="label label-wide">Basket</h2>
          <button type="button" onClick={() => setOpen(false)} className="label label-mute">
            Close
          </button>
        </div>

        <div className="rule mt-5 pt-6">
          <p className="label">{product.title}</p>
          <p className="label label-mute mt-2">{product.leadTime}</p>
        </div>

        <div className="mt-10">
          <RequestForm products={products} initialHandle={product.handle} />
        </div>
      </div>
    </>
  );
}
