"use client";

import { useEffect } from "react";
import { usePreferences } from "./Preferences";

export function RevealEffects() {
  const { motion } = usePreferences();
  useEffect(() => {
    if (!motion || !("IntersectionObserver" in window)) return;
    // Only animate offscreen content; the server-rendered page stays readable without JS.
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    items.forEach((item) => {
      if (item.getBoundingClientRect().top > window.innerHeight) {
        item.classList.add("reveal-pending");
        observer.observe(item);
      }
    });
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      let parent = event.target.closest<HTMLElement>("[data-reveal]");
      while (parent) {
        parent.classList.remove("reveal-pending");
        observer.unobserve(parent);
        parent =
          parent.parentElement?.closest<HTMLElement>("[data-reveal]") ?? null;
      }
    };
    document.addEventListener("focusin", revealFocused);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", revealFocused);
      items.forEach((item) => item.classList.remove("reveal-pending"));
    };
  }, [motion]);
  return null;
}
