"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

export default function UnderlineTitle({
  children,
  as: Tag = "span",
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`underline-draw ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
