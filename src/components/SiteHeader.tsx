"use client";

import { useEffect, useRef, useState } from "react";
import { personal, site } from "@/lib/content";
import { Icon } from "./Icon";
import { usePreferences } from "./Preferences";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { light, motion, toggleTheme, toggleMotion } = usePreferences();
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a
          className="brand"
          href="/#top"
          aria-label={`${personal.displayName} home`}
        >
          {personal.brand}
          <span className="brand-dot">.</span>
          <span className="brand-bracket">/</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {site.navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button motion-button"
            type="button"
            onClick={toggleMotion}
            aria-label={
              motion
                ? "Pause animations"
                : "Enable animations (respects reduced motion)"
            }
            title={motion ? "Pause animations" : "Enable animations"}
          >
            <Icon name={motion ? "pause" : "play"} size={17} />
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={
              light ? "Switch to dark theme" : "Switch to light theme"
            }
            title={light ? "Dark theme" : "Light theme"}
          >
            <Icon name={light ? "moon" : "sun"} size={18} />
          </button>
          <a
            className="button button-small header-resume"
            href={personal.resume}
            download={personal.resumeDownloadName}
            aria-label={personal.resumeLabel}
          >
            Résumé <Icon name="download" size={15} />
          </a>
          <button
            ref={menuButton}
            className="icon-button menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        className="mobile-nav shell"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {site.navigation.map((item) => (
          <a href={item.href} onClick={() => setOpen(false)} key={item.href}>
            {item.label}
          </a>
        ))}
        <a href="/#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
        <a
          href={personal.resume}
          download={personal.resumeDownloadName}
          onClick={() => setOpen(false)}
        >
          {personal.resumeLabel}
        </a>
      </nav>
    </header>
  );
}
