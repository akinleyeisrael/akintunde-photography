import { defineArrayMember, defineField, defineType } from "sanity";

export const exhibition = defineType({
  name: "exhibition",
  title: "Exhibition",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "poster", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "year", type: "number", validation: (r) => r.required().integer() }),
    defineField({ name: "datePublished", title: "Date published", type: "date" }),
    defineField({ name: "venue", type: "string" }),
    defineField({ name: "writeup", title: "Write-up", type: "array", of: [defineArrayMember({ type: "block" })] }),
  ],
  preview: { select: { title: "title", subtitle: "year", media: "poster" } },
});