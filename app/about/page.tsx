import Image from "next/image";
import { Poppins, Urbanist } from "next/font/google";
import { defineQuery, PortableText, type PortableTextBlock } from "next-sanity";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { client, urlFor } from "@/sanity/lib/home";

const urbanist = Urbanist({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

const ABOUT_QUERY = defineQuery(
  `*[_id == "aboutPage"][0]{ title, portrait, bio, email, awards }`
);

type Img = { asset?: { _ref: string } };

type About = {
  title?: string;
  portrait?: Img;
  bio?: PortableTextBlock[];
  email?: string;
  awards?: {
    _key: string;
    title: string;
    organisation?: string;
    year?: number;
    description?: string;
    image?: Img;
    link?: string;
  }[];
} | null;

export const revalidate = 60;

export default async function AboutPage() {
  const data = await client.fetch<About>(ABOUT_QUERY);

  return (
    <main
      className={`${poppins.className} min-h-screen bg-black px-6 py-16 text-neutral-200 md:py-28`}
    >
      <h1
        className={`${urbanist.className} mb-16 text-center text-5xl md:mb-32 md:text-8xl`}
      >
        {data?.title ?? "About & Contact"}
      </h1>

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 md:flex-row md:items-start">
        {data?.portrait?.asset && (
          <Image
            src={urlFor(data.portrait).width(720).height(720).auto("format").url()}
            alt="Portrait of Akintunde"
            width={360}
            height={360}
            className="shrink-0 rounded-full"
          />
        )}

        <div className="max-w-xl space-y-6 text-lg leading-relaxed md:text-2xl [&_a]:underline [&_a]:underline-offset-4">
          {data?.bio && <PortableText value={data.bio} />}
          {data?.email && (
            <p>
              <a href={`mailto:${data.email}`}>{data.email}</a>
            </p>
          )}
        </div>
      </div>

      {!!data?.awards?.length && (
        <section className="mx-auto mt-28 max-w-7xl">
          <h2
            className={`${urbanist.className} mb-10 text-center text-4xl md:text-6xl`}
          >
            Awards
          </h2>

          <Carousel opts={{ align: "start" }} className="mx-10">
            <CarouselContent>
              {data.awards.map((award) => (
                <CarouselItem key={award._key} className="md:basis-1/2">
                  <Card className="h-full overflow-hidden rounded-none border-neutral-800 bg-neutral-950 pt-0 text-neutral-200">
                    {award.image?.asset && (
                      <Image
                        src={urlFor(award.image).width(1400).height(1050).auto("format").url()}
                        alt={award.title}
                        width={1400}
                        height={1050}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="h-auto w-full rounded-none!"
                      />
                    )}
                    <CardContent className="space-y-2 pt-6">
                      <p className="text-sm text-amber-300">{award.year}</p>
                      <h3 className="text-2xl font-bold">{award.title}</h3>
                      <p className="text-neutral-400">{award.organisation}</p>
                      {award.description && (
                        <p className="line-clamp-3 text-sm leading-relaxed text-neutral-300">
                          {award.description}
                        </p>
                      )}
                      {award.link && (
                        <a
                          href={award.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block underline underline-offset-4"
                        >
                          View award
                        </a>
                      )}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="bg-neutral-900 text-white" />
            <CarouselNext className="bg-neutral-900 text-white" />
          </Carousel>
        </section>
      )}
    </main>
  );
}