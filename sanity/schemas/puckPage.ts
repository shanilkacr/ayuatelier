import { defineField, defineType } from "sanity";

export const puckPage = defineType({
  name: "puckPage",
  title: "Puck page",
  type: "document",
  fields: [
    defineField({
      name: "path",
      type: "string",
      validation: (r) => r.required(),
      description: 'Site path without leading slash. Use empty string for home.',
    }),
    defineField({
      name: "draft",
      title: "Draft JSON",
      type: "text",
      rows: 8,
    }),
    defineField({
      name: "published",
      title: "Published JSON",
      type: "text",
      rows: 8,
    }),
    defineField({ name: "updatedAt", type: "datetime" }),
    defineField({ name: "publishedAt", type: "datetime" }),
  ],
  preview: {
    select: { path: "path", publishedAt: "publishedAt" },
    prepare({ path, publishedAt }) {
      return {
        title: path === "" ? "Home" : path,
        subtitle: publishedAt ? `Published ${publishedAt}` : "Draft only",
      };
    },
  },
});
