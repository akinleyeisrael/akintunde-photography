import Link from "next/link";

export default function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <nav className="flex items-center justify-between px-6 md:px-10 py-6 md:py-8">
        <div className="flex items-center gap-8 md:gap-10 flex-1 text-gray-50">
          <a
            href="#"
            aria-label="Home"
            className="w-6 h-6 rounded-full border border-bone/70 flex items-center justify-center"
          >
            <span className="w-2 h-2 rounded-full bg-bone/70" />
          </a>
          <Link
            href="/work"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            Editorial
          </Link>
          <a
            href="#about"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            About / Contact
          </a>
        </div>

        <a
          href="#"
          className="font-display text-base md:text-xl tracking-[0.3em]  text-bone flex-1 text-center text-gray-50"
        >
          Akintunde Akinleye
        </a>

        <div className="flex items-center justify-end gap-5 flex-1">
          <a
            href="mailto:hello@elenavasquez.com"
            aria-label="Email"
            className="text-bone/80 hover:text-bone transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="4" width="20" height="16" rx="1.5" />
              <path d="M3 6l9 7 9-7" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-bone/80 hover:text-bone transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </nav>
    </header>
  );
}
