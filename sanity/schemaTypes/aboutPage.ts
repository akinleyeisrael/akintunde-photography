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
  ],
});