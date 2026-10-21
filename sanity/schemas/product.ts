import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Piece",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "handle",
      title: "Handle (must match the Shopify handle)",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "subtitle", type: "string", description: "One line, shown on cards" }),
    defineField({ name: "description", type: "text", rows: 6 }),
    defineField({
      name: "leadTime",
      type: "string",
      initialValue: "Made to order — 4 to 5 weeks",
    }),
    defineField({ name: "priceOnRequest", type: "boolean", initialValue: false }),
    defineField({ name: "price", type: "number", description: "Ignored once Shopify is live" }),
    defineField({
      name: "images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "altText", type: "string" }] }],
    }),
    defineField({ name: "materials", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "colourways",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "details",
      title: "Accordion details",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "body", type: "text", rows: 4 },
          ],
        },
      ],
    }),
    defineField({
      name: "collections",
      type: "array",
      of: [{ type: "reference", to: [{ type: "collection" }] }],
    }),
    defineField({ name: "madeIn", type: "string", initialValue: "Sri Lanka" }),
  ],
  preview: { select: { title: "title", subtitle: "subtitle" } },
});
