"use client";

import type { FieldRenderFunctions } from "@measured/puck";
import type clientConfig from "@/puck/clientConfig";
import { ImageField } from "./ImageField";

export const editorFieldTypes: Partial<FieldRenderFunctions<typeof clientConfig>> = {
  radio: ({ field, value, onChange, name }) => {
    const options = field.type === "radio" ? field.options : [];
    return (
      <div className="ayu-field-segmented" role="radiogroup" aria-label={name}>
        {options.map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            role="radio"
            aria-checked={value === opt.value}
            className={value === opt.value ? "is-active" : ""}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    );
  },
};

export function puckImageField(label: string) {
  return {
    type: "custom" as const,
    label,
    render: ({
      value,
      onChange,
    }: {
      value: string | undefined;
      onChange: (v: string) => void;
    }) => <ImageField value={value ?? ""} onChange={onChange} label={label} />,
  };
}
