import UnderlineTitle from "./UnderlineTitle";

export default function Hero() {
  return (
    <section id="work" className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-void">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">
        {/* Left: soil ground, abstract palm frond + figure silhouette */}
        <div className="relative h-full overflow-hidden bg-soil">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 15%, #7c5a41 0%, #6b4a34 45%, #4a3325 100%)",
            }}
          />
          <svg
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-90"
            width="70%"
            viewBox="0 0 400 520"
            fill="none"
          >
            {Array.from({ length: 13 }).map((_, i) => {
              const angle = -70 + i * 11.5;
              return (
                <line
                  key={i}
                  x1="200"
                  y1="500"
                  x2={200 + 190 * Math.sin((angle * Math.PI) / 180)}
                  y2={500 - 480 * Math.cos((angle * Math.PI) / 180)}
                  stroke="#8fae6e"
                  strokeWidth="10"
                  strokeLinecap="round"
                  opacity={0.5}
                />
              );
            })}
            <ellipse cx="200" cy="300" rx="46" ry="120" fill="#2b2118" opacity="0.85" />
            <circle cx="200" cy="165" r="30" fill="#2b2118" opacity="0.85" />
          </svg>
          <div className="grain" />
          <div className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-void/10" />
        </div>

        {/* Right: forest canopy from above */}
        <div className="relative h-full overflow-hidden bg-canopy">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(140% 100% at 80% 20%, #4d6a3a 0%, #33481f 40%, #1f2e14 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at 20% 30%, rgba(143,174,110,0.25) 0 2px, transparent 3px 14px), repeating-radial-gradient(circle at 70% 65%, rgba(90,120,60,0.3) 0 3px, transparent 4px 20px)",
            }}
          />
          <div className="grain" />
          <div className="absolute inset-0 bg-gradient-to-b from-void/30 via-transparent to-void/40" />

          <div className="absolute inset-0 flex flex-col items-start md:items-end justify-center px-6 md:px-14 text-left md:text-right gap-4">
            <UnderlineTitle
              as="h1"
              className="font-display italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-bone max-w-xl"
            >
              Roots of Defiance
            </UnderlineTitle>
            <UnderlineTitle
              as="p"
              delay={200}
              className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-bone/80"
            >
              Human Stories From the Forest&rsquo;s Edge
            </UnderlineTitle>
          </div>
        </div>
      </div>
    </section>
  );
}
