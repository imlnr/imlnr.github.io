"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePreferences } from "./Preferences";

export function ProjectStack({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const { motion } = usePreferences();

  useEffect(() => {
    const stack = container.current;
    if (!stack || !motion) return;

    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".project-card"));
    const desktop = window.matchMedia("(min-width: 760px)");
    const offsets = cards.map((_, index) => 96 + index * 16);
    let frame = 0;
    let focusFrame = 0;
    let disposed = false;
    let anchor: { element: HTMLElement; top: number } | null = null;

    cards.forEach((card, index) => {
      card.style.setProperty("--stack-top", `${offsets[index]}px`);
      card.style.setProperty("--stack-order", String(index + 1));
    });

    const draw = () => {
      frame = 0;
      if (disposed || stack.dataset.stackActive !== "true") return;
      // Read all positions before writing transforms to avoid layout thrashing.
      const positions = cards.map((card) => card.getBoundingClientRect().top);
      cards.forEach((card, index) => {
        const distance = positions[index + 1] - offsets[index + 1];
        const progress =
          index === cards.length - 1
            ? 0
            : Math.max(0, Math.min(1, 1 - distance / (window.innerHeight * 0.65)));
        card.style.setProperty("--stack-scale", String(1 - progress * 0.045));
      });
    };

    const schedule = () => {
      if (!disposed && !frame) frame = window.requestAnimationFrame(draw);
    };

    const measure = () => {
      if (disposed) return;
      const focused = document.activeElement;
      const keyboardInside =
        focused instanceof HTMLElement &&
        stack.contains(focused) &&
        focused.matches(":focus-visible");
      // Tall cards, expanded details and keyboard navigation need normal flow
      // so another card never obscures content or a focused control.
      const enabled =
        desktop.matches &&
        cards.length > 1 &&
        !keyboardInside &&
        !stack.querySelector(".project-details[open]") &&
        cards.every(
          (card, index) =>
            card.offsetHeight + offsets[index] + 24 <= window.innerHeight,
        );
      stack.dataset.stackActive = String(enabled);
      if (!enabled) {
        cards.forEach((card) => card.style.removeProperty("--stack-scale"));
      }
      // Keep the clicked disclosure in place when switching out of the stack.
      if (anchor) {
        const delta = anchor.element.getBoundingClientRect().top - anchor.top;
        window.scrollBy({ top: delta, behavior: "instant" });
        anchor = null;
      }
      schedule();
    };

    const rememberDisclosure = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const summary = target.closest<HTMLElement>(".project-details > summary");
      if (summary) {
        anchor = { element: summary, top: summary.getBoundingClientRect().top };
      }
    };

    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.matches(":focus-visible")) {
        anchor = { element: target, top: target.getBoundingClientRect().top };
      }
      measure();
    };

    const onBlur = () => {
      window.cancelAnimationFrame(focusFrame);
      focusFrame = window.requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(measure);
    cards.forEach((card) => observer.observe(card));
    stack.addEventListener("click", rememberDisclosure, true);
    stack.addEventListener("toggle", measure, true);
    stack.addEventListener("focusin", onFocus);
    stack.addEventListener("focusout", onBlur);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    measure();

    return () => {
      disposed = true;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(focusFrame);
      stack.removeEventListener("click", rememberDisclosure, true);
      stack.removeEventListener("toggle", measure, true);
      stack.removeEventListener("focusin", onFocus);
      stack.removeEventListener("focusout", onBlur);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      delete stack.dataset.stackActive;
      cards.forEach((card) => {
        ["--stack-top", "--stack-order", "--stack-scale"].forEach((property) =>
          card.style.removeProperty(property),
        );
      });
    };
  }, [motion]);

  return (
    <div ref={container} className="featured-projects">
      {children}
    </div>
  );
}
