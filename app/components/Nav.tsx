import Link from "next/link";
import { HiOutlineMail } from "react-icons/hi";
import { FiInstagram, FiYoutube } from "react-icons/fi";

export default function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <nav className="flex items-center justify-between px-6 md:px-10 py-6 md:py-8">
        <div className="flex items-center gap-8 md:gap-10 flex-1 text-gray-50">
          <Link
            href="/"
            aria-label="Home"
            className="w-6 h-6 rounded-full border border-bone/70 flex items-center justify-center"
          >
            <span className="w-2 h-2 rounded-full bg-bone/70" />
          </Link>
          <Link
            href="/work"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            Editorial
          </Link>
          <Link
            href="#about"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            About / Contact
          </Link>
          <Link
            href="/blog"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/recent-work"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            Recent Work
          </Link>
          <Link
            href="/publications"
            className="hidden sm:inline text-xs tracking-[0.2em] uppercase text-bone/80 hover:text-bone transition-colors"
          >
            Publications
          </Link>
        </div>

        <Link
          href="/"
          className="font-display text-base md:text-xl tracking-[0.3em] text-bone flex-1 text-center text-gray-50"
        >
          Akintunde Akinleye
        </Link>

        <div className="flex items-center justify-end gap-5 flex-1 text-gray-50">
          <Link
            href="mailto:hello@akintude"
            aria-label="Email"
            className="text-bone/80 hover:text-bone transition-colors"
          >
            <HiOutlineMail size={18} />
          </Link>
          <Link
            href="https://instagram.com"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
            className="text-bone/80 hover:text-bone transition-colors"
          >
            <FiInstagram size={18} />
          </Link>
          <Link
            href="/videos"
            aria-label="YouTube"
            target="_blank"
            rel="noopener noreferrer"
            className="text-bone/80 hover:text-bone transition-colors"
          >
            <FiYoutube size={18} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
