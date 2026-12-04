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
    return () => {
      observer.disconnect();
      items.forEach((item) => item.classList.remove("reveal-pending"));
    };
  }, [motion]);
  return null;
}
