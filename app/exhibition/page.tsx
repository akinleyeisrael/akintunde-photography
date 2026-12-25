import Image from "next/image";
import { defineQuery, PortableText, type PortableTextBlock } from "next-sanity";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { client, urlFor } from "@/sanity/lib/home";

const QUERY = defineQuery(`*[_type == "exhibition" && defined(poster.asset)]
  | order(year desc, datePublished desc){
    _id, title, poster, year, datePublished, venue, writeup,
    "size": poster.asset->metadata.dimensions
  }`);

type Exhibition = {
  _id: string;
  title: string;
  poster: { asset: { _ref: string } };
  year?: number;
  datePublished?: string;
  venue?: string;
  writeup?: PortableTextBlock[];
  size: { width: number; height: number };
};

export const revalidate = 60;

export default async function ExhibitionsPage() {
  const items = await client.fetch<Exhibition[]>(QUERY);

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-neutral-200">
      <h1 className="mb-12 text-center text-5xl md:text-7xl">Exhibitions</h1>

      <div className="mx-auto max-w-[100rem] columns-1 gap-6 sm:columns-2 lg:columns-3">
        {items.map((item) => {
          const thumb = urlFor(item.poster).width(1200).auto("format").url();
          const large = urlFor(item.poster)
            .width(2400)
            .quality(90)
            .auto("format")
            .url();

          return (
            <Dialog key={item._id}>
              <DialogTrigger className="mb-6 block w-full cursor-zoom-in break-inside-avoid overflow-hidden ">
                <Image
                  src={thumb}
                  alt={item.title}
                  width={item.size.width}
                  height={item.size.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full"
                />
              </DialogTrigger>

              <DialogContent
                aria-describedby={undefined}
                className="h-[95vh] w-[98vw] max-w-none overflow-y-auto border-neutral-800 bg-neutral-950 p-4 text-neutral-200 sm:max-w-none"
              >
                <div className="grid gap-6 lg:h-full lg:min-h-0 lg:grid-cols-[1fr_22rem]">
                  <div className="relative h-[75vh] lg:h-[calc(95vh-2rem)]">
                    <Image
                      src={large}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 98vw, 75vw"
                      className="object-contain"
                    />
                  </div>

                  <div className="space-y-4 lg:max-h-[calc(95vh-2rem)] lg:overflow-y-auto lg:pt-10">
                    <DialogTitle className="text-3xl">{item.title}</DialogTitle>
                    <p className="text-neutral-400">
                      {[item.venue, item.year].filter(Boolean).join(", ")}
                    </p>
                    {item.writeup && <PortableText value={item.writeup} />}
                    {item.datePublished && (
                      <p className="text-sm text-neutral-400">
                        Published{" "}
                        {new Date(item.datePublished).toLocaleDateString(
                          "en-GB",
                          { day: "numeric", month: "long", year: "numeric" }
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          );
        })}
      </div>
    </main>
  );
}
