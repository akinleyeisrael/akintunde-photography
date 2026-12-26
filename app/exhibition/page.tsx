import Image from "next/image";
import { defineQuery, PortableText, type PortableTextBlock } from "next-sanity";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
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

const large = (item: Exhibition) =>
  urlFor(item.poster).width(2400).quality(90).auto("format").url();

export default async function ExhibitionsPage() {
  const items = await client.fetch<Exhibition[]>(QUERY);

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-neutral-200">
      <h1 className="mb-12 text-center text-5xl md:text-7xl">Exhibitions</h1>

      <div className="mx-auto max-w-[100rem] columns-1 gap-6 sm:columns-2 lg:columns-3">
        {items.map((item, index) => (
          <Dialog key={item._id}>
            <DialogTrigger className="mb-6 block w-full cursor-zoom-in break-inside-avoid overflow-hidden">
              <Image
                src={urlFor(item.poster).width(1200).auto("format").url()}
                alt={item.title}
                width={item.size.width}
                height={item.size.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full"
              />
            </DialogTrigger>

            <DialogContent
              aria-describedby={undefined}
              className="max-h-[95vh] w-[96vw] max-w-none overflow-y-auto border-neutral-800 bg-neutral-950 p-5 text-neutral-200 sm:max-w-none"
            >
              <DialogTitle className="sr-only">Exhibition viewer</DialogTitle>

              <Carousel opts={{ loop: true, startIndex: index }} className="w-full min-w-0">
                <CarouselContent>
                  {items.map((show) => (
                    <CarouselItem key={show._id}>
                      <div className="grid items-center gap-10 px-12 lg:grid-cols-[1fr_26rem]">
                        <div className="relative h-[60vh] lg:h-[85vh]">
                          <Image src={large(show)} alt={show.title} fill
                            sizes="(max-width: 1024px) 96vw, 65vw" className="object-contain" />
                        </div>

                        <div className="text-left lg:max-h-[85vh] lg:overflow-y-auto">
                          <h2 className="text-3xl leading-tight md:text-4xl">{show.title}</h2>
                          <p className="mt-3 text-neutral-400">
                            {[show.venue, show.year].filter(Boolean).join(", ")}
                          </p>
                          <div className="mt-6 space-y-4 border-t border-neutral-800 pt-6 leading-7">
                            {show.writeup && <PortableText value={show.writeup} />}
                          </div>
                          {show.datePublished && (
                            <p className="mt-6 text-sm text-neutral-500">
                              Published{" "}
                              {new Date(show.datePublished).toLocaleDateString("en-GB", {
                                day: "numeric", month: "long", year: "numeric",
                              })}
                            </p>
                          )}
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {items.length > 1 && (
                  <>
                    <CarouselPrevious className="left-0 bg-neutral-900 text-white" />
                    <CarouselNext className="right-0 bg-neutral-900 text-white" />
                  </>
                )}
              </Carousel>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </main>
  );
}