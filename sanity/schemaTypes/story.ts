import { defineArrayMember, defineField, defineType } from "sanity";

export const story = defineType({
  name: "story",
  title: "Story",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "date", type: "date" }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "cover", type: "image", options: { hotspot: true } }),
    defineField({ name: "description", type: "text" }),
    defineField({
      name: "gallery",
      type: "array",
      of: [defineArrayMember({
        type: "image",
        options: { hotspot: true },
        fields: [defineField({ name: "caption", type: "string" })],
      })],
    }),
  ],
});