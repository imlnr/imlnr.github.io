"use client";

import { useEffect, useRef, useState } from "react";
import { personal, site } from "@/lib/content";
import { Icon } from "./Icon";
import { usePreferences } from "./Preferences";
import { ResumeLink } from "./ResumeLink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const { light, motion, toggleTheme, toggleMotion } = usePreferences();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = 160;
      let active = "";
      site.navigation.forEach(({ href }) => {
        const section = document.getElementById(href.split("#")[1]);
        if (section && section.getBoundingClientRect().top <= threshold)
          active = href;
      });
      setCurrent(active);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const desktop = matchMedia("(min-width: 801px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);
  function navigate(href: string) {
    setOpen(false);
    requestAnimationFrame(() => {
      document
        .getElementById(href.split("#")[1])
        ?.focus({ preventScroll: true });
    });
  }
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
    <header
      className="site-header"
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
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
            <a
              href={item.href}
              key={item.href}
              aria-current={current === item.href ? "location" : undefined}
            >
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
          <ResumeLink className="button button-small header-resume">
            {personal.resumeLabel} <Icon name="download" size={15} />
          </ResumeLink>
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
          <a
            href={item.href}
            onClick={() => navigate(item.href)}
            key={item.href}
            aria-current={current === item.href ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
        <ResumeLink onActivate={() => setOpen(false)}>
          {personal.resumeLabel}
        </ResumeLink>
      </nav>
    </header>
  );
}
