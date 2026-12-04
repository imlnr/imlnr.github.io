"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "./Preferences";

const colors = [
  "var(--rainbow-violet)",
  "var(--rainbow-indigo)",
  "var(--rainbow-blue)",
  "var(--rainbow-cyan)",
  "var(--rainbow-green)",
  "var(--rainbow-amber)",
  "var(--rainbow-pink)",
];

// Separate dashes let the rainbow respond locally to the pointer, like a field
// of little compass needles. Geometry is deterministic for static export.
const segments = colors.flatMap((color, band) => {
  const radius = 400 - band * 19;
  const count = Math.floor((Math.PI * radius) / 35);
  return Array.from({ length: count }, (_, index) => {
    const angle = Math.PI + ((index + 0.5) / count) * Math.PI;
    const x = Number((450 + Math.cos(angle) * radius).toFixed(3));
    const y = Number((460 + Math.sin(angle) * radius).toFixed(3));
    const rotation = Number(((angle * 180) / Math.PI + 90).toFixed(3));
    return {
      color,
      x,
      y,
      rotation,
      transform: `translate(${x} ${y}) rotate(${rotation})`,
    };
  });
});

/** Original interactive artwork, shared by the hero and footer. */
export function RainbowRibbon({
  className = "",
  celebrating = false,
}: {
  className?: string;
  celebrating?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { motion } = usePreferences();
  const interaction = useRef<{
    celebrating: boolean;
    wake?: () => void;
  }>({ celebrating });

  useEffect(() => {
    const svg = svgRef.current;
    const stage = svg?.closest<HTMLElement>("[data-rainbow-stage]");
    if (!svg || !stage || !motion) return;

    const lines = Array.from(svg.querySelectorAll<SVGLineElement>("line"));
    const springs = segments.map(() => ({ angle: 0, velocity: 0, x: 0, y: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let previousTime = 0;
    let visible = true;

    const draw = (time: number) => {
      frame = 0;
      const dt = previousTime ? Math.min((time - previousTime) / 16.667, 2) : 1;
      previousTime = time;
      const target =
        pointer ??
        (interaction.current.celebrating ? { x: 450, y: 250 } : null);
      svg.dataset.interacting = String(Boolean(target));
      let unsettled = false;

      segments.forEach((segment, index) => {
        const spring = springs[index];
        let angle = 0;
        let pushX = 0;
        let pushY = 0;
        if (target) {
          const dx = target.x - segment.x;
          const dy = target.y - segment.y;
          const distance = Math.hypot(dx, dy);
          // A line has no head or tail: take the shortest turn modulo 180°.
          const direction = (Math.atan2(dy, dx) * 180) / Math.PI;
          const difference =
            ((((direction - segment.rotation) % 180) + 270) % 180) - 90;
          angle = difference * Math.min(1, Math.max(0, (650 - distance) / 240));
          const push = Math.max(0, 1 - distance / 110) * 16;
          if (distance > 0.01) {
            pushX = (-dx / distance) * push;
            pushY = (-dy / distance) * push;
          }
        }
        spring.velocity =
          (spring.velocity + (angle - spring.angle) * 0.13 * dt) *
          Math.pow(0.7, dt);
        spring.angle += spring.velocity * dt;
        const ease = 1 - Math.pow(0.76, dt);
        spring.x += (pushX - spring.x) * ease;
        spring.y += (pushY - spring.y) * ease;
        const moving =
          Math.abs(angle - spring.angle) +
            Math.abs(spring.velocity) +
            Math.abs(pushX - spring.x) +
            Math.abs(pushY - spring.y) >
          0.025;
        unsettled ||= moving;
        lines[index].setAttribute(
          "transform",
          !moving && !target
            ? segment.transform
            : `translate(${(segment.x + spring.x).toFixed(3)} ${(segment.y + spring.y).toFixed(3)}) rotate(${(segment.rotation + spring.angle).toFixed(3)})`,
        );
      });
      // Nothing runs once the dashes settle, or while this artwork is offscreen.
      if (unsettled && visible) frame = requestAnimationFrame(draw);
      else previousTime = 0;
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      // SVG coordinates include the responsive scale and decorative rotation.
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
        matrix.inverse(),
      );
      pointer = { x: point.x, y: point.y };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    const release = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") leave();
    };
    interaction.current.wake = wake;
    stage.addEventListener("pointermove", move, { passive: true });
    stage.addEventListener("pointerdown", move, { passive: true });
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("scroll", leave, { passive: true });
    window.addEventListener("resize", leave);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        pointer = null;
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }
    });
    observer.observe(stage);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      interaction.current.wake = undefined;
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointerup", release);
      stage.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("scroll", leave);
      window.removeEventListener("resize", leave);
      lines.forEach((line, index) =>
        line.setAttribute("transform", segments[index].transform),
      );
      delete svg.dataset.interacting;
    };
  }, [motion]);

  useEffect(() => {
    interaction.current.celebrating = celebrating;
    interaction.current.wake?.();
  }, [celebrating]);

  return (
    <svg
      ref={svgRef}
      className={`rainbow-ribbon ${className}`}
      viewBox="0 0 900 490"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {segments.map((segment, index) => (
        <line
          key={index}
          x1="-10.5"
          x2="10.5"
          y1="0"
          y2="0"
          stroke={segment.color}
          strokeWidth="11"
          strokeLinecap="round"
          transform={segment.transform}
        />
      ))}
    </svg>
  );
}
