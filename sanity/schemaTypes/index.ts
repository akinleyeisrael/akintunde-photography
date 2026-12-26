import { type SchemaTypeDefinition } from "sanity";
import { homePage } from "./homePage";
import { aboutPage } from "./aboutPage";
import { exhibition } from "./exhibition";
import { blogPost } from "./blogPost";
import { workPage, workPhoto } from "./work";


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // keep your existing types here, such as the one from story.ts
    homePage,
    aboutPage,
    exhibition,
    blogPost,
    workPage,
    workPhoto,
  ],
};