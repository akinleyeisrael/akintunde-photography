import { defineArrayMember, defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    defineField({
      name: "stories",
      type: "array",
      of: [
        defineArrayMember({
          name: "homeStory",
          title: "Story",
          type: "object",
          fields: [
            defineField({ name: "publication", type: "string" }),
            defineField({ name: "title", type: "string" }),
            defineField({
              name: "link",
              title: "Story link",
              type: "url",
              description: "Optional. Paste the full address, starting with https://",
            }),
            defineField({
              name: "photos",
              type: "array",
              options: { layout: "grid" },
              of: [
                defineArrayMember({
                  type: "image",
                  options: { hotspot: true },
                  fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  ],
});