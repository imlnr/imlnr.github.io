"use client";

import { createContext, useContext, useEffect, useState } from "react";

const PreferencesContext = createContext({
  light: false,
  motion: true,
  toggleTheme: () => {},
  toggleMotion: () => {},
});

export function Preferences({ children }: { children: React.ReactNode }) {
  const [light, setLight] = useState(false);
  const [motion, setMotion] = useState(true);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setLight(document.documentElement.dataset.theme === "light");
    let saved = false;
    try {
      saved = localStorage.getItem("portfolio-motion") === "off";
    } catch {}
    setMotion(!media.matches && !saved);
    setReady(true);
    const change = () => {
      let paused = false;
      try {
        paused = localStorage.getItem("portfolio-motion") === "off";
      } catch {}
      setMotion(!media.matches && !paused);
    };
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = light ? "light" : "dark";
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [light, motion, ready]);
  const toggleTheme = () =>
    setLight((value) => {
      try {
        localStorage.setItem("portfolio-theme", value ? "dark" : "light");
      } catch {}
      return !value;
    });
  const toggleMotion = () =>
    setMotion((value) => {
      // The OS preference always wins over optional decorative motion.
      const next =
        !value &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      try {
        localStorage.setItem("portfolio-motion", next ? "on" : "off");
      } catch {}
      return next;
    });
  return (
    <PreferencesContext.Provider
      value={{ light, motion, toggleTheme, toggleMotion }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export const usePreferences = () => useContext(PreferencesContext);
