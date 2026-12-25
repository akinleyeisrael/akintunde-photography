"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Poppins, Urbanist } from "next/font/google";
import { FaInstagram } from "react-icons/fa6";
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
  { href: "/about", label: "About / Contact", name: "About and contact" },
  { href: "/exhibition", label: "Exhibitions", name: "exhibitions" },
  { href: "/blog", label: "blog", name: "blog" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="grid w-full grid-cols-1 items-center justify-items-center gap-5 bg-black px-[4vw] py-8 text-white md:h-[182px] md:grid-cols-[1fr_auto_1fr] md:gap-0 md:pt-[54px] md:pb-[102px]">
      <NavigationMenu
        className={cn(
          poppins.className,
          "order-2 flex-none md:order-1 md:justify-self-start"
        )}
      >
        <NavigationMenuList className="gap-[31px]">
          {links.map(({ href, label, name }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <NavigationMenuItem key={href}>
                <NavigationMenuLink
                  active={active}
                  render={<Link href={href} aria-label={name} />}
                  className="rounded-none bg-transparent p-0 text-[17px] leading-[26px] text-white underline-offset-[7px] hover:bg-transparent hover:opacity-70 focus:bg-transparent data-active:bg-transparent data-active:underline data-active:decoration-1 data-active:hover:bg-transparent data-active:focus:bg-transparent"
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

      <div className="order-3 flex items-center gap-[35px] md:justify-self-end">
        <a
          href="mailto:hello@example.com"
          aria-label="Email"
          className="hover:opacity-70"
        >
          <HiOutlineMail className="size-6" />
        </a>
        <a
          href="https://instagram.com/yourhandle"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="hover:opacity-70"
        >
          <FaInstagram className="size-[22px]" />
        </a>
      </div>
    </header>
  );
}
