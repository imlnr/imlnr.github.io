"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { footer } from "@/lib/content";
import { Icon } from "./Icon";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 420);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  function returnFocus(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;

    // Move keyboard focus out of the control before it hides near the top.
    // The native anchor handles scrolling, using the site's motion preference.
    document
      .querySelector<HTMLAnchorElement>(".site-header .brand")
      ?.focus({ preventScroll: true });
  }

  return (
    <a
      className="scroll-to-top"
      href="#top"
      data-visible={visible}
      aria-label={footer.backToTopLabel}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={returnFocus}
    >
      <Icon name="arrow-up" size={22} />
      <span className="scroll-to-top-label" aria-hidden="true">
        {footer.backToTopLabel}
      </span>
    </a>
  );
}
