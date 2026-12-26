"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const email = "hello@example.com"; // replace
const instagram = "https://instagram.com/yourhandle"; // replace

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About / Contact" },
  { href: "/exhibition", label: "Exhibitions" },
  { href: "/blog", label: "Blog" },
];

const serif = "font-[family-name:var(--font-fraunces)]";
const linkStyle =
  "text-neutral-300 underline-offset-4 hover:text-white hover:underline";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;

  return (
    <footer className="border-t border-neutral-800 bg-black px-6 pt-20 pb-8 text-white md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className={`${serif} text-3xl`}>Akintunde</p>
            <p className="mt-3 max-w-sm leading-7 text-neutral-400">
              Documentary photojournalist. Stories, assignments and licensing.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 text-sm text-neutral-500">Explore</p>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyle}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 text-sm text-neutral-500">Connect</p>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${email}`} className={linkStyle}>
                  Email
                </a>
              </li>
              <li>
                <a
                  href={instagram}
                  target="_blank"
                  rel="noreferrer"
                  className={linkStyle}
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-neutral-800 pt-6 text-sm text-neutral-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Akintunde. All photographs reserved.
          </p>
          <p>Developed by Akinola Akinleye</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="self-start hover:text-white"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
