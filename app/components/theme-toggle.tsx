"use client";

import { useSyncExternalStore } from "react";

import {
  isTheme,
  THEMES,
  THEME_STORAGE_KEY,
  type Theme,
} from "../theme";

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readTheme(): Theme {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    return isTheme(storedTheme) ? storedTheme : getSystemTheme();
  } catch {
    return getSystemTheme();
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function getThemeSnapshot(): Theme | null {
  if (typeof window === "undefined") {
    return null;
  }

  return readTheme();
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => null);

  function handleThemeChange(nextTheme: Theme) {
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {}

    emitChange();
  }

  return (
    <div className="theme-toggle inline-flex items-center gap-1 rounded-full border border-border bg-background p-1">
      {THEMES.map((option) => {
        const active = theme === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => handleThemeChange(option)}
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
              active
                ? "bg-foreground text-background"
                : "text-muted hover:bg-surface hover:text-foreground"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
