"use client";

import { useEffect } from "react";

export default function ProtectImages() {
  useEffect(() => {
    const block = (e: Event) => {
      // keep right-click working in form fields
      if (e.target instanceof Element && e.target.closest("input, textarea"))
        return;
      e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  return null;
}
