import { defineField, defineType } from "sanity";

export const workPage = defineType({
  name: "workPage",
  title: "Work page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", initialValue: "Explore the gallery" }),
    defineField({ name: "description", type: "text", rows: 3 }),
  ],
});

export const workPhoto = defineType({
  name: "workPhoto",
  title: "Work photo",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "image", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "year", type: "number", validation: (r) => r.required().integer() }),
    defineField({ name: "credit", title: "Photographer credit", type: "string" }),
    defineField({ name: "award", type: "string", description: "For example: Winner. Leave empty if none." }),
    defineField({ name: "caption", type: "text", rows: 4 }),
  ],
  preview: { select: { title: "title", subtitle: "year", media: "image" } },
});