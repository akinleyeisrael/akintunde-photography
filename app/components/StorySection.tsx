import Image from "next/image";
import UnderlineTitle from "./UnderlineTitle";

type Align = "left" | "right";

export default function StorySection({
  title,
  location,
  year,
  image,
  imageAlt,
  align = "left",
}: {
  title: string;
  location: string;
  year: string;
  image: string;
  imageAlt?: string;
  align?: Align;
}) {
  const alignClasses =
    align === "left"
      ? "items-start text-left"
      : "items-end text-right md:pr-14";

  return (
    <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden ">
      {/* Photo background */}
      <Image
        src={image}
        alt={imageAlt ?? title}
        fill
        priority={false}
        sizes="100vw"
        className="object-cover"
      />

      {/* Darken the photo a touch so text stays legible everywhere */}
      <div className="absolute inset-0 bg-black/35" />

      <div className="grain" />
      <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/10 to-transparent" />

      <div
        className={`relative z-10 h-full flex flex-col justify-end px-6 md:px-14 pb-10 md:pb-14 gap-3 ${alignClasses}`}
      >
        <span className="text-xs tracking-[0.25em] uppercase text-gray-400">
          {location} &middot; {year}
        </span>
        <UnderlineTitle
          as="h2"
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-gray-300 max-w-2xl"
        >
          {title}
        </UnderlineTitle>
      </div>
    </section>
  );
}
