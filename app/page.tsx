import Image from "next/image";
import Link from "next/link";
import { defineQuery } from "next-sanity";
import { client, urlFor } from "@/sanity/lib/home";
import StoryHero, { type Slide } from "./StoryHero";

const QUERY = defineQuery(`*[_id == "homePage"][0]{ intro, stories }`);

type Story = {
  _key: string;
  title?: string;
  link?: string;
  slug?: { current: string };
  summary?: string;
  location?: string;
  year?: number;
  publication?: string;
  photos?: {
    asset?: { _ref: string };
    alt?: string;
    hotspot?: { x: number; y: number };
  }[];
};

type Home = { intro?: string; stories?: Story[] } | null;

export default async function HomePage() {
  const home = await client.fetch<Home>(
    QUERY,
    {},
    { next: { revalidate: 60 } }
  );
  const stories = home?.stories ?? [];

  const slides: Slide[] = stories.flatMap((story) => {
    const cover = story.photos?.find((p) => p.asset);
    if (!cover) return [];
    return [
      {
        key: story._key,
        src: urlFor(cover).width(2400).auto("format").url(),
        alt: cover.alt ?? "",
        position: `${(cover.hotspot?.x ?? 0.5) * 100}% ${(cover.hotspot?.y ?? 0.5) * 100}%`,
        title: story.title ?? "",
        place: [story.location, story.year, story.publication]
          .filter(Boolean)
          .join(" · "),
        summary: story.summary,
        // your Sanity link first, otherwise the story page on this site
        href:
          story.link || (story.slug ? `/stories/${story.slug.current}` : "/"),
      },
    ];
  });

  return (
    <main className="min-h-screen bg-black px-6 pt-20 pb-12 text-white md:px-[6vw]">
      <StoryHero slides={slides.slice(0, 5)} />

      {home?.intro && (
        <p className="mx-auto my-20 max-w-3xl text-center font-serif text-2xl md:text-4xl">
          {home.intro}
        </p>
      )}

      <section className="grid gap-10 md:grid-cols-3">
        {slides.map((s) => (
          <Link
            key={s.key}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
            className="group"
          >
            <div className="relative aspect-3/2">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectPosition: s.position }}
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-sm text-neutral-400">{s.place}</p>
            <h2 className="mt-1 font-serif text-2xl group-hover:underline">
              {s.title}
            </h2>
          </Link>
        ))}
      </section>
    </main>
  );
}
