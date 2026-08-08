export default function Home() {
    return (
      <div className="min-h-screen bg-black py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          {/* Panel 1 */}
          <figure className="group relative aspect-[4/5] overflow-hidden bg-neutral-900 sm:aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop"
              alt="Mountain landscape at sunrise"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-xs text-neutral-300 opacity-0 transition-opacity group-hover:opacity-100">
              Photo by Unsplash
            </figcaption>
          </figure>
  
          {/* Panel 2 */}
          <figure className="group relative aspect-[4/5] overflow-hidden bg-neutral-900 sm:aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80&auto=format&fit=crop"
              alt="City street at night"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-xs text-neutral-300 opacity-0 transition-opacity group-hover:opacity-100">
              Photo by Unsplash
            </figcaption>
          </figure>
        </div>
  
        {/* <p className="mx-auto max-w-6xl px-1 pt-3 text-center text-xs text-neutral-600">
          Two-panel layout · images from Unsplash, swap for your own in{" "}
          <code className="text-neutral-500">src/app/page.tsx</code>
        </p> */}
      </div>
    );
  }
  