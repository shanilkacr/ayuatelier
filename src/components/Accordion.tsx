"use client";

import { useState } from "react";

type Item = { title: string; body: string };

export function Accordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="rule">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.title} className="border-b border-rule">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="label flex w-full items-center justify-between py-4 text-left"
            >
              <span>{item.title}</span>
              <span aria-hidden className="label label-mute">
                {open ? "−" : "+"}
              </span>
            </button>
            {open && <p className="copy max-w-[58ch] pb-6">{item.body}</p>}
          </div>
        );
      })}
    </div>
  );
}
