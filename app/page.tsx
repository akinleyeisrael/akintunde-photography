import Image from "next/image";
import { Urbanist } from "next/font/google";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { client, urlFor, HOME_QUERY, type Home } from "@/sanity/lib/home";

const urbanist = Urbanist({ subsets: ["latin", "latin-ext"] });

export const revalidate = 60;

export default async function HomePage() {
  const data = await client.fetch<Home>(HOME_QUERY);

  return (
    <main className={`${urbanist.className} min-h-screen bg-black px-6 py-16 text-white md:py-28`}>
      <div className="mx-auto max-w-[91rem] space-y-24">
        {!data?.stories?.length && <p>No stories yet. Add one in /studio and publish.</p>}

        {data?.stories?.map((story) => (
          <section key={story._key}>
            <h2 className="mb-10 text-2xl md:mb-14 md:text-3xl">
              {[story.publication, story.title].filter(Boolean).join(" / ")}
            </h2>

            <div className="grid gap-6 md:grid-cols-3 md:gap-12 xl:gap-20">
              {story.photos?.filter((p) => p.asset).map((photo) => (
                <Dialog key={photo._key}>
                  <DialogTrigger className="cursor-zoom-in focus-visible:outline-2 focus-visible:outline-white">
                    <AspectRatio ratio={3 / 2}>
                      <Image
                        src={urlFor(photo).width(900).height(600).auto("format").url()}
                        alt={photo.alt ?? ""}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </AspectRatio>
                  </DialogTrigger>
                  <DialogContent aria-describedby={undefined} className="max-w-[95vw] border-none bg-black p-2 text-white sm:max-w-5xl">
                    <DialogTitle className="sr-only">{photo.alt || story.title}</DialogTitle>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={urlFor(photo).width(2000).auto("format").url()}
                      alt={photo.alt ?? ""}
                      className="mx-auto max-h-[85vh] w-auto"
                    />
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
