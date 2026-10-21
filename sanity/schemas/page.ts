import { defineField, defineType } from "sanity";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "handle",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "intro", type: "text", rows: 2 }),
    defineField({
      name: "body",
      title: "Editorial body",
      type: "array",
      of: [{ type: "block", styles: [{ title: "Normal", value: "normal" }, { title: "Section heading", value: "h2" }] }],
      description: "Use for long-form editorial. Leave empty if this page is built with blocks.",
    }),
    defineField({
      name: "puck",
      title: "Block layout",
      type: "text",
      rows: 4,
      description:
        "JSON written by the AYU visual editor. Edited through the editor, not by hand.",
    }),
    defineField({
      name: "seo",
      type: "object",
      fields: [
        { name: "title", type: "string" },
        { name: "description", type: "text", rows: 2 },
      ],
    }),
  ],
});
