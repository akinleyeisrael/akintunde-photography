import type { StructureResolver } from "sanity/structure";

const singletons = ["homePage", "aboutPage", "workPage"];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .id("homePage")
        .title("Home page")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .id("aboutPage")
        .title("About page")
        .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
      S.listItem()
        .id("workPage")
        .title("Work page")
        .child(S.document().schemaType("workPage").documentId("workPage")),
      // Exhibitions, blog posts, work photos and other types appear automatically
      ...S.documentTypeListItems().filter(
        (item) => !singletons.includes(item.getId()!)
      ),
    ]);