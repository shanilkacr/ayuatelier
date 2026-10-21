import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "announcement", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "instagram", type: "url" }),
    defineField({
      name: "nav",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string" },
            { name: "href", type: "string" },
          ],
        },
      ],
    }),
  ],
});
