import Image from "next/image";
import { editorialSections } from "../data/editorial";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        {/* Hero */}
        <h1 className="text-center text-6xl font-light tracking-wide text-white sm:text-7xl">
          Editorial
        </h1>

        {/* Sections */}
        <div className="mt-28 flex flex-col gap-24 sm:mt-36 sm:gap-28">
          {editorialSections.map((section) => (
            <section key={section.title}>
              <h2 className="text-base font-light text-white/90 sm:text-lg">
                {section.publication}{" "}
                <span className="text-white/60">/</span> {section.title}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-6">
                {section.images.map((image) => (
                  <div
                    key={image.url}
                    className="group relative aspect-[7/5] w-full overflow-hidden bg-white/5"
                  >
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
