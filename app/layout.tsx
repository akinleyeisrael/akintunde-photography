import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import { cn } from "@/lib/utils";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Akintunde — Photojournalist",
    template: "%s | Akintunde",
  },
  description:
    "Photojournalism by Akintunde: stories, assignments and documentary work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(fraunces.variable, inter.variable)}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <NavBar />
        <main className="flex-1">{children}</main>
        <footer className="border-t px-6 py-8 text-sm">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} Akintunde</p>
            <p className="font-[family-name:var(--font-fraunces)] italic">
              Photojournalist
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
