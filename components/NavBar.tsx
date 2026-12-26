"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Poppins, Urbanist } from "next/font/google";
import { FaInstagram, FaYoutube } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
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
  { href: "/about", label: "About / Contact / Awards", name: "About and contact" },
  { href: "/exhibition", label: "Exhibition", name: "Exhibition" },
  { href: "/blog", label: "blog", name: "blog" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 grid w-full grid-cols-1 items-center justify-items-center px-[4vw] text-white transition-all duration-300 md:grid-cols-[1fr_auto_1fr] md:gap-0",
        scrolled
          ? "gap-3 border-white/15 bg-white/10 py-6 shadow-lg backdrop-blur-lg backdrop-saturate-150 md:h-25"
          : "gap-5 border-transparent bg-black py-8 md:h-45.5 md:pt-13.5 md:pb-25.5"
      )}
    >
      <NavigationMenu
        className={cn(
          poppins.className,
          "order-2 flex-none md:order-1 md:justify-self-start"
        )}
      >
        <NavigationMenuList className="gap-7.75">
          {links.map(({ href, label, name }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <NavigationMenuItem key={href}>
                <NavigationMenuLink
                  active={active}
                  render={<Link href={href} aria-label={name} />}
                  className="rounded-none bg-transparent p-0 text-[17px] leading-6.5 text-white underline-offset-[7px] hover:bg-transparent hover:opacity-70 focus:bg-transparent data-active:bg-transparent data-active:underline data-active:decoration-1 data-active:hover:bg-transparent data-active:focus:bg-transparent"
                >
                  {label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      <Link
        href="/"
        className={cn(
          urbanist.className,
          "order-1 text-[27px] leading-none md:order-2"
        )}
      >
        AKINTUNDE
      </Link>

      <div className="order-3 flex items-center gap-8.75 md:justify-self-end">
        <a
          href="mailto:akintudeee52@gmail.com"
          aria-label="Email"
          className="hover:opacity-70"
        >
          <HiOutlineMail className="size-6" />
        </a>
        <a
          href="https://www.instagram.com/dr.a.k.i.n.t.u.n.d.e/?hl=en"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="hover:opacity-70"
        >
          <FaInstagram className="size-5.5" />
        </a>
        <a
          href="https://www.youtube.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="hover:opacity-70"
        >
          <FaYoutube className="size-5.5" />
        </a>
      </div>
    </header>
  );
}
