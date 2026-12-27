"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Poppins } from "next/font/google";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { House, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const poppins = Poppins({ subsets: ["latin"], weight: "400" });

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About • Contact • Awards" },
  { href: "/exhibition", label: "Exhibition" },
  { href: "/blog", label: "Blog" },
];

const socials = [
  { href: "mailto:akintudeee52@gmail.com", name: "Email", Icon: HiOutlineMail },
  {
    href: "https://www.instagram.com/dr.a.k.i.n.t.u.n.d.e/?hl=en",
    name: "Instagram",
    Icon: FaInstagram,
  },
  { href: "https://www.youtube.com", name: "YouTube", Icon: FaYoutube },
  { href: "https://www.facebook.com", name: "Facebook", Icon: FaFacebookF },
];

export default function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // close the mobile menu when the page changes
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    // two thresholds stop the bar flickering as its height changes
    const onScroll = () =>
      setScrolled((was) => (was ? window.scrollY > 10 : window.scrollY > 100));

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // hide on single blog posts, but keep it on /blog
  if (pathname.startsWith("/blog/")) return null;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const home = (
    <Link
      href="/"
      aria-label="Home"
      onClick={() => setOpen(false)}
      className="hover:opacity-70"
    >
      <House className="size-5" />
    </Link>
  );

  const icons = socials.map(({ href, name, Icon }) => (
    <a
      key={name}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={name}
      className="transition-opacity hover:opacity-70"
    >
      <Icon className="size-5" />
    </a>
  ));

  return (
    <header
      className={cn(
        poppins.className,
        "sticky top-0 z-50 w-full border-b text-white transition-colors duration-300",
        scrolled || open
          ? "border-white/10 bg-white/10 shadow-lg backdrop-blur-lg backdrop-saturate-150"
          : "border-transparent bg-black"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between px-6 transition-all duration-300 md:px-[4vw]",
          scrolled ? "h-16 md:h-20" : "h-24 md:h-30"
        )}
      >
        {/* desktop links */}
        <nav className="hidden items-center gap-8 md:flex">
          {home}
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "text-base underline-offset-8 transition-colors hover:text-white",
                isActive(href) ? "text-white underline" : "text-white/70"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">{home}</div>

        <div className="hidden items-center gap-6 md:flex">{icons}</div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 p-2 md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 px-6 pb-4 md:hidden"
        >
          <nav className="flex flex-col">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn(
                  "py-3 text-lg",
                  isActive(href) && "underline underline-offset-8"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-8 pt-3">{icons}</div>
        </div>
      )}
    </header>
  );
}
