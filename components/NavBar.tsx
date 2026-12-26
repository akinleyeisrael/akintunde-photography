"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Poppins, Urbanist } from "next/font/google";
import { FaInstagram, FaYoutube } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const poppins = Poppins({ subsets: ["latin"], weight: "400" });
const urbanist = Urbanist({ subsets: ["latin"], weight: "400" });

const links = [
  { href: "/", label: "⌂", name: "Home" },
  { href: "/work", label: "Work", name: "Work" },
  {
    href: "/about",
    label: "About • Contact • Awards",
    name: "About, contact and awards",
  },
  { href: "/exhibition", label: "Exhibition", name: "Exhibition" },
  { href: "/blog", label: "blog", name: "blog" },
];

const socials = [
  { href: "mailto:akintudeee52@gmail.com", name: "Email", Icon: HiOutlineMail },
  {
    href: "https://www.instagram.com/dr.a.k.i.n.t.u.n.d.e/?hl=en",
    name: "Instagram",
    Icon: FaInstagram,
  },
  { href: "https://www.youtube.com", name: "YouTube", Icon: FaYoutube },
];

export default function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Two thresholds stop the bar flickering as its height changes
    const onScroll = () =>
      setScrolled((was) => (was ? window.scrollY > 10 : window.scrollY > 130));

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // hide on single blog posts (/blog/some-post), but keep it on /blog
  if (pathname.startsWith("/blog/")) return null;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const icons = socials.map(({ href, name, Icon }) => (
    <a
      key={name}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={name}
      className="hover:opacity-70"
    >
      <Icon className="size-6" />
    </a>
  ));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 flex w-full flex-wrap items-center justify-between px-6 text-white transition-all duration-300 md:grid md:grid-cols-[1fr_auto_1fr] md:px-[4vw]",
        scrolled
          ? "bg-white/10 py-3 shadow-lg backdrop-blur-lg backdrop-saturate-150 md:h-18"
          : "bg-black py-4 md:h-24"
      )}
    >
      {/* desktop links */}
      <NavigationMenu
        className={cn(
          poppins.className,
          "hidden flex-none md:flex md:justify-self-start"
        )}
      >
        <NavigationMenuList className="gap-7.75">
          {links.map(({ href, label, name }) => (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                active={isActive(href)}
                render={<Link href={href} aria-label={name} />}
                className="rounded-none bg-transparent p-0 text-[17px] leading-6.5 text-white underline-offset-[7px] hover:bg-transparent hover:opacity-70 focus:bg-transparent data-active:bg-transparent data-active:underline data-active:decoration-1 data-active:hover:bg-transparent data-active:focus:bg-transparent"
              >
                {label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <Link
        href="/"
        onClick={() => setOpen(false)}
        className={cn(urbanist.className, "text-[27px] leading-none")}
      >
        AKINTUNDE
      </Link>

      {/* desktop icons */}
      <div className="hidden items-center gap-8.75 md:flex md:justify-self-end">
        {icons}
      </div>

      {/* mobile menu button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 p-2 md:hidden"
      >
        {open ? <X className="size-7" /> : <Menu className="size-7" />}
      </button>

      {/* mobile collapsible panel */}
      {open && (
        <div
          id="mobile-menu"
          className={cn(
            poppins.className,
            "mt-4 w-full border-t border-white/15 pt-2 md:hidden"
          )}
        >
          <nav className="flex flex-col">
            {links.map(({ href, label, name }) => (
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
                {href === "/" ? name : label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-8 py-4">{icons}</div>
        </div>
      )}
    </header>
  );
}
