// Apply saved appearance before hydration to avoid a theme flash.
(() => {
  let theme = "dark";
  let paused = false;
  try {
    theme =
      localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    paused = localStorage.getItem("portfolio-motion") === "off";
  } catch {
    // The portfolio still works when browser storage is unavailable.
  }
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.motion =
    paused || reducedMotion ? "off" : "on";
})();
