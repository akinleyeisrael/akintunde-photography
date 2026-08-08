"use client";

import { useEffect, useState } from "react";
import type { YoutubeVideo } from "../lib/youtube";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function VideoGrid({ videos }: { videos: YoutubeVideo[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = videos.find((v) => v.id === activeId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
  }, [activeId]);

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-32 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-bone/50">
          No videos yet
        </p>
        <p className="text-xs text-bone/30">
          New uploads will appear here automatically.
        </p>
      </div>
    );
  }

  const [featured, ...rest] = videos;

  return (
    <>
      {/* Featured / most recent upload */}
      <button
        onClick={() => setActiveId(featured.id)}
        className="group relative block w-full overflow-hidden rounded-sm"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featured.thumbnail}
            alt={featured.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <PlayGlyph className="absolute inset-0 m-auto h-14 w-14 opacity-90 transition-transform duration-300 group-hover:scale-110" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-6 text-left">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-bone/40">
              Latest &middot; {formatDate(featured.publishedAt)}
            </p>
            <h2 className="mt-2 font-display text-2xl text-bone md:text-3xl">
              {featured.title}
            </h2>
          </div>
          {featured.duration && (
            <span className="mt-1 whitespace-nowrap text-xs tracking-[0.15em] text-bone/40">
              {featured.duration}
            </span>
          )}
        </div>
      </button>

      {/* Rest of the archive */}
      {rest.length > 0 && (
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((video) => (
            <button
              key={video.id}
              onClick={() => setActiveId(video.id)}
              className="group text-left"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-neutral-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
                <PlayGlyph className="absolute inset-0 m-auto h-9 w-9 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {video.duration && (
                  <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] tracking-wide text-bone/90">
                    {video.duration}
                  </span>
                )}
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-bone/40">
                {formatDate(video.publishedAt)}
              </p>
              <h3 className="mt-1 text-base leading-snug text-bone/90 transition-colors group-hover:text-bone">
                {video.title}
              </h3>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox player */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={() => setActiveId(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setActiveId(null)}
            className="absolute right-5 top-5 text-bone/60 transition-colors hover:text-bone"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div
            className="aspect-video w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${active.id}?autoplay=1&rel=0`}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <p className="mt-4 text-sm text-bone/70">{active.title}</p>
          </div>
        </div>
      )}
    </>
  );
}

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      className={className}
      fill="none"
    >
      <circle cx="28" cy="28" r="27" stroke="white" strokeOpacity="0.7" />
      <path d="M23 18.5L38 28L23 37.5V18.5Z" fill="white" />
    </svg>
  );
}
