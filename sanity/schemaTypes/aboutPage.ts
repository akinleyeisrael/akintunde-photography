import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", initialValue: "About & Contact" }),
    defineField({ name: "portrait", type: "image", options: { hotspot: true } }),
    defineField({ name: "bio", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "email", type: "string", validation: (r) => r.email() }),
    defineField({
      name: "awards",
      type: "array",
      of: [
        defineArrayMember({
          name: "award",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "organisation", type: "string" }),
            defineField({ name: "year", type: "number" }),
            defineField({ name: "image", type: "image", options: { hotspot: true } }),
            defineField({ name: "link", type: "url" }),
            defineField({
              name: "description",
              type: "text",
              rows: 3,
              validation: (r) => r.max(200),
              description: "example : upload a picture of you taking the award"
            }),
          ],
          preview: { select: { title: "title", subtitle: "year", media: "image" } },
        }),
      ],
    }),
  ],
});