"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";
const THEMES = ["light", "dark"];
const DEFAULT_THEME = "dark";

/* ------------------------------------------------------------------ */
/*  Theme store                                                        */
/*                                                                     */
/*  The <html> class is applied before hydration by                    */
/*  `src/instrumentation-client.js`. This store keeps React state in   */
/*  sync with that DOM/localStorage state without a hydration mismatch. */
/* ------------------------------------------------------------------ */

let currentTheme;
const listeners = new Set();

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.remove(...THEMES);
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

function subscribe(callback) {
  listeners.add(callback);

  const handleStorage = (event) => {
    if (event.key !== STORAGE_KEY) return;
    currentTheme = THEMES.includes(event.newValue)
      ? event.newValue
      : DEFAULT_THEME;
    applyTheme(currentTheme);
    callback();
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot() {
  if (currentTheme === undefined) {
    currentTheme = readStoredTheme();
  }
  return currentTheme;
}

// `undefined` on the server (and during hydration) so theme-dependent markup
// renders identically on both sides, then React re-renders with the real value.
function getServerSnapshot() {
  return undefined;
}

function setTheme(next) {
  const value = typeof next === "function" ? next(getSnapshot()) : next;
  const theme = THEMES.includes(value) ? value : DEFAULT_THEME;

  currentTheme = theme;
  applyTheme(theme);

  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }

  listeners.forEach((listener) => listener());
}

const ThemeContext = createContext({
  theme: undefined,
  resolvedTheme: undefined,
  setTheme: () => {},
  themes: THEMES,
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function Providers({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme: theme,
      systemTheme: undefined,
      forcedTheme: undefined,
      setTheme,
      themes: THEMES,
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
