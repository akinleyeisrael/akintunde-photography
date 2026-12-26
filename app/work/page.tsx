import { defineQuery } from "next-sanity";
import { client, urlFor } from "@/sanity/lib/home";
import Gallery, { type Photo } from "./Gallery";

const QUERY = defineQuery(`{
  "page": *[_id == "workPage"][0]{ title, description },
  "photos": *[_type == "workPhoto" && defined(image.asset)] | order(year desc, _createdAt desc){
    _id, title, year, credit, award, caption, image,
    "ratio": image.asset->metadata.dimensions.aspectRatio
  }
}`);

type Data = {
  page?: { title?: string; description?: string };
  photos: (Omit<Photo, "src"> & { image: { asset: { _ref: string } } })[];
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const { year } = await searchParams;
  const { page, photos } = await client.fetch<Data>(
    QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  const items = photos.map(({ image, ...photo }) => ({
    ...photo,
    src: urlFor(image).width(1800).auto("format").url(),
  }));

  return (
    <main className="min-h-screen bg-black px-6 py-14 text-neutral-100">
      <div className="mx-auto max-w-[87.5rem]">
        <h1 className="text-4xl font-bold">
          {page?.title ?? "Explore the gallery"}
        </h1>
        <p className="mt-8 text-lg leading-8 text-neutral-400">
          {page?.description}
        </p>
        <Gallery photos={items} initialYear={Number(year) || items[0]?.year} />
      </div>
    </main>
  );
}
