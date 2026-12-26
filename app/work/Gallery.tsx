"use client";

import { useState } from "react";
import Image from "next/image";
import { Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export type Photo = {
  _id: string;
  title: string;
  year: number;
  credit?: string;
  award?: string;
  caption?: string;
  ratio: number;
  src: string;
};

type Filter = number | "all";

export default function Gallery({ photos, initialYear }: { photos: Photo[]; initialYear?: Filter }) {
  const [year, setYear] = useState<Filter>(initialYear ?? "all");
  const [copied, setCopied] = useState(false);
  const filters: Filter[] = ["all", ...new Set(photos.map((p) => p.year))];
  const visible = year === "all" ? photos : photos.filter((p) => p.year === year);

  function choose(value: Filter) {
    setYear(value);
    setCopied(false);
    window.history.replaceState(null, "", `?year=${value}`);
  }

  async function share() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
  }

  return (
    <>
      <div className="my-10 flex flex-wrap items-center justify-between gap-4 border-y border-neutral-700 py-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-neutral-400">Edit filters</span>
          {filters.map((f) => (
            <Button key={f} variant="ghost" onClick={() => choose(f)} aria-pressed={f === year}
              className={`rounded-none border ${f === year ? "border-red-400" : "border-neutral-700"}`}>
              {f === "all" ? "All" : f}
            </Button>
          ))}
        </div>
        <Button variant="ghost" onClick={share}>
          <Share2 className="text-red-400" /> {copied ? "Link copied" : "Share this page"}
        </Button>
      </div>

      <div className="flex flex-wrap gap-10">
        {visible.map((photo, index) => (
          <Dialog key={photo._id}>
            <DialogTrigger
              className="relative h-fit cursor-zoom-in"
              style={{ flexGrow: photo.ratio, flexBasis: `${photo.ratio * 20}rem` }}
            >
              <span className="relative block" style={{ aspectRatio: photo.ratio }}>
                <Image src={photo.src} alt={photo.title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </span>
              {photo.credit && (
                <span className="absolute right-2 top-3 text-[10px] [writing-mode:vertical-rl] rotate-180">
                  © {photo.credit}
                </span>
              )}
              {photo.award && (
                <Badge className="absolute -bottom-3 left-2 rounded-none bg-neutral-800 text-amber-300">
                  ✸ {photo.award}
                </Badge>
              )}
            </DialogTrigger>

            <DialogContent aria-describedby={undefined}
              className="max-h-[95vh] w-[96vw] max-w-none overflow-y-auto border-neutral-800 bg-neutral-950 text-neutral-100 sm:max-w-none">
              <DialogTitle className="sr-only">Work viewer</DialogTitle>

              {/* startIndex opens the carousel on the work that was clicked */}
              <Carousel opts={{ loop: true, startIndex: index }} className="w-full min-w-0">
                <CarouselContent>
                  {visible.map((work, i) => (
                    <CarouselItem key={work._id}>
                      <div className="relative h-[70vh]">
                        <Image src={work.src} alt={work.title} fill sizes="96vw" className="object-contain" />
                      </div>
                      <div className="mt-4 space-y-2">
                        <h2 className="text-2xl">{work.title}</h2>
                        <p className="text-neutral-400">
                          {[work.credit, work.year].filter(Boolean).join(", ")} 
                        </p>
                        {work.caption && <p>{work.caption}</p>}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {visible.length > 1 && (
                  <>
                    <CarouselPrevious className="left-2 top-[35vh] bg-black/60 text-white" />
                    <CarouselNext className="right-2 top-[35vh] bg-black/60 text-white" />
                  </>
                )}
              </Carousel>
            </DialogContent>
          </Dialog>
        ))}
        {/* stops the last row from stretching */}
        <div className="grow-[10]" />
      </div>
    </>
  );
}