import { createClient, defineQuery } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2026-01-01",
  useCdn: false,
});

const builder = createImageUrlBuilder(client);
export const urlFor = (source: SanityImageSource) => builder.image(source);

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{ stories }`);

export type Photo = { _key: string; asset?: { _ref: string }; alt?: string };
export type Story = { _key: string; publication?: string; title: string; photos?: Photo[] };
export type Home = { stories?: Story[] } | null;