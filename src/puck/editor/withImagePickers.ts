import type { Config } from "@measured/puck";
import type { PuckComponentMap } from "@/puck/blockDefs";
import { puckImageField } from "./fieldTypes";

const IMAGE_FIELD_KEYS = new Set(["imageUrl", "leftImageUrl", "rightImageUrl"]);

type FieldDef = Record<string, unknown>;

function fieldLabel(field: FieldDef, key: string): string {
  const raw = typeof field.label === "string" ? field.label : key;
  return raw.replace(/\s+URL$/i, "");
}

function transformFields(fields: FieldDef): FieldDef {
  const out: FieldDef = { ...fields };

  for (const [key, field] of Object.entries(fields)) {
    if (!field || typeof field !== "object") continue;

    const typed = field as FieldDef;

    if (IMAGE_FIELD_KEYS.has(key) && typed.type === "text") {
      out[key] = puckImageField(fieldLabel(typed, key));
      continue;
    }

    if (typed.type === "array" && typed.arrayFields && typeof typed.arrayFields === "object") {
      out[key] = {
        ...typed,
        arrayFields: transformFields(typed.arrayFields as FieldDef),
      };
    }
  }

  return out;
}

/** Client editor config only — swaps text image fields for the media picker. */
export function withImagePickers(
  config: Config<PuckComponentMap>,
): Config<PuckComponentMap> {
  const components = { ...config.components };

  for (const key of Object.keys(components) as (keyof PuckComponentMap)[]) {
    const def = components[key];
    if (!def?.fields) continue;
    Object.assign(def, {
      fields: transformFields(def.fields as FieldDef),
    });
  }

  return { ...config, components };
}
