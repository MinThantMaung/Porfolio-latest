import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const storageKey = "theme";
const themeChangeEvent = "portfolio-theme-change";
let theme: Theme = "dark";

function applyTheme(value: Theme) {
  theme = value;
  const root = document.documentElement;
  root.classList.toggle("dark", value === "dark");
  root.classList.toggle("light", value === "light");
  root.style.colorScheme = value;
}

export function initializeTheme() {
  let savedTheme: string | null = null;
  try {
    savedTheme = window.localStorage.getItem(storageKey);
  } catch {
    // Use dark mode if browser storage is unavailable.
  }
  applyTheme(savedTheme === "light" ? "light" : "dark");

  window.addEventListener("storage", (event) => {
    if (event.storageArea === window.localStorage && (event.key === storageKey || event.key === null)) {
      applyTheme(event.newValue === "light" ? "light" : "dark");
      window.dispatchEvent(new Event(themeChangeEvent));
    }
  });
}

export function setTheme(value: Theme) {
  applyTheme(value);
  try {
    window.localStorage.setItem(storageKey, value);
  } catch {
    // The selected theme still applies for this visit.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

function subscribe(onThemeChange: () => void) {
  window.addEventListener(themeChangeEvent, onThemeChange);
  return () => window.removeEventListener(themeChangeEvent, onThemeChange);
}

function getTheme() {
  return theme;
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme);
}
