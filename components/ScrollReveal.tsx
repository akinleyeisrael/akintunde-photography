"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/studio")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // only animate things that start below the screen, so nothing flashes
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main h1, main h2, main h3, main p, main img"
      )
    ).filter(
      (el) =>
        !el.closest(
          '[aria-label="Featured stories"], [data-slot="carousel"]'
        ) && el.getBoundingClientRect().top > window.innerHeight
    );

    elements.forEach((el) => (el.style.opacity = "0"));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.style.opacity = "";
        el.animate(
          [
            { opacity: 0, translate: "0 40px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 700, easing: "ease-out" }
        );
        observer.unobserve(el);
      });
    });

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      elements.forEach((el) => (el.style.opacity = ""));
    };
  }, [pathname]);

  return null;
}
