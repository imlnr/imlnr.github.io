"use client";

import { useEffect } from "react";

/** Open a case study from a shared hash without introducing another page. */
export function ProjectNavigation() {
  useEffect(() => {
    let frame = 0;
    const openHash = () => {
      let id: string;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      if (!id.startsWith("details-") && !id.startsWith("project-")) return;
      const target = document.getElementById(id);
      if (!target) return;
      const details =
        target instanceof HTMLDetailsElement
          ? target
          : target.querySelector<HTMLDetailsElement>(".project-details");
      if (!details) return;
      let ancestor: HTMLElement | null = details;
      while (ancestor) {
        if (ancestor instanceof HTMLDetailsElement) ancestor.open = true;
        ancestor.classList.remove("reveal-pending");
        ancestor = ancestor.parentElement;
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const summary = details.querySelector<HTMLElement>("summary");
        summary?.focus({ preventScroll: true });
        details.scrollIntoView({ block: "start", behavior: "instant" });
      });
    };
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (
        anchor &&
        anchor.origin === location.origin &&
        anchor.pathname === location.pathname &&
        anchor.hash === location.hash
      )
        openHash();
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openHash);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
