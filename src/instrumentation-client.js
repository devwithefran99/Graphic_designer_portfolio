// Runs before React hydration (Next.js client instrumentation), so the saved
// theme is on <html> before the app becomes interactive. Keeping this out of
// the React tree avoids React's "Encountered a script tag" warning.

const THEMES = ["light", "dark"];
const DEFAULT_THEME = "dark";

try {
  const stored = window.localStorage.getItem("theme");
  const theme = THEMES.includes(stored) ? stored : DEFAULT_THEME;
  const root = document.documentElement;

  root.classList.remove(...THEMES);
  root.classList.add(theme);
  root.style.colorScheme = theme;
} catch {
  // localStorage can be unavailable (private mode, blocked cookies).
  document.documentElement.classList.add(DEFAULT_THEME);
}

// The opening animation (Preloader.jsx) plays once per browser tab.
try {
  if (window.sessionStorage.getItem("preloaded")) {
    document.documentElement.classList.add("preloaded");
  } else {
    window.sessionStorage.setItem("preloaded", "1");
  }
} catch {
  // sessionStorage can be unavailable: the animation simply plays again.
}
