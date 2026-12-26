"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";

export type Slide = {
  key: string;
  src: string;
  alt: string;
  position: string;
  title: string;
  place: string;
  summary?: string;
  href: string;
};

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function StoryHero({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);

  // no auto-play for people who have asked for less motion
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false // value used on the server
  );

  // null means the visitor hasn't pressed Play or Pause yet
  const [choice, setPaused] = useState<boolean | null>(null);
  const paused = choice ?? reducedMotion;

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % slides.length), 7000);
    return () => clearTimeout(timer);
  }, [active, paused, slides.length]);

  if (!slides.length) return null;
  const current = active % slides.length;
  const slide = slides[current];

  return (
    <section
      aria-label="Featured stories"
      className="relative -mx-6 -mt-12 h-[88svh] min-h-136 overflow-hidden md:mx-[-6vw]"
    >
      {slides.map((s, i) => (
        <Image
          key={s.key}
          src={s.src}
          alt={i === current ? s.alt : ""}
          fill
          priority={i === 0}
          sizes="100vw"
          style={{ objectPosition: s.position }}
          className={`object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-8 md:px-[6vw]">
        <p className="text-neutral-300">{slide.place}</p>
        <h1 className="mt-2 max-w-4xl font-serif text-4xl leading-tight md:text-7xl">
          {slide.title}
        </h1>
        {slide.summary && (
          <p className="mt-4 line-clamp-3 max-w-2xl text-lg text-neutral-200">{slide.summary}</p>
        )}
        <Link
          href={slide.href}
          className="mt-6 inline-block border border-white px-6 py-3 hover:bg-white hover:text-black"
        >
          See the story →
        </Link>

        <div className="mt-8 flex items-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setActive(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === current}
              className="flex-1 py-3"
            >
              <span className={`block h-0.5 ${i === current ? "bg-white" : "bg-white/30"}`} />
            </button>
          ))}
          <button onClick={() => setPaused(!paused)} className="w-14 text-sm">
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}