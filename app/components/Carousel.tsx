"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import { useState } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";

type Slide = {
  src: string;
  alt: string;
  caption?: string;
};

const slides: Slide[] = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80&auto=format&fit=crop",
    alt: "Mountain landscape at sunrise",
    caption: "Sunrise over the ridgeline",
  },
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80&auto=format&fit=crop",
    alt: "City street at night",
    caption: "Downtown after dark",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=80&auto=format&fit=crop",
    alt: "Forest path in autumn",
    caption: "A quiet trail in fall",
  },
  {
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600&q=80&auto=format&fit=crop",
    alt: "Desert dunes at dusk",
    caption: "Dunes at golden hour",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80&auto=format&fit=crop",
    alt: "Ocean coastline from above",
    caption: "Coastline, seen from above",
  },
];

export default function Carousel() {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Main viewport */}
      <Swiper
        modules={[Navigation, Pagination, Keyboard, Thumbs]}
        navigation
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        thumbs={{ swiper: thumbsSwiper }}
        loop
        className="main-swiper aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-900"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.src}>
            <div className="relative h-full w-full">
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="text-sm text-neutral-100">{slide.caption}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <Swiper
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        watchSlidesProgress
        slidesPerView={5}
        spaceBetween={8}
        className="thumbs-swiper mt-3"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.src} className="!h-16 cursor-pointer">
            <img
              src={slide.src}
              alt=""
              className="h-16 w-full rounded-lg object-cover opacity-60 ring-2 ring-transparent transition-all [.swiper-slide-thumb-active_&]:opacity-100 [.swiper-slide-thumb-active_&]:ring-neutral-100"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
