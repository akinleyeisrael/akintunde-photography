import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { cn } from "@/lib/utils";
import ProtectImages from "@/components/ProtectImages";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Akintunde — Photojournalist", template: "%s | Akintunde" },
  description: "Photojournalism by Akintunde: stories, assignments and documentary work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(fraunces.variable, inter.variable)}>
      <body className="flex min-h-screen flex-col bg-black font-sans text-white antialiased">
        <NavBar />
        <ProtectImages />
        <div className="flex-1">{children}</div>
        <ScrollReveal />
        <Footer />
      </body>
    </html>
  );
}