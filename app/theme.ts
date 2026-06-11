export const THEME_STORAGE_KEY = "theme";

export const THEMES = ["light", "dark"] as const;

export type Theme = (typeof THEMES)[number];

export function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

export const THEME_INIT_SCRIPT = `(function(){try{var storageKey=${JSON.stringify(
  THEME_STORAGE_KEY
)};var root=document.documentElement;var storedTheme=localStorage.getItem(storageKey);var systemTheme=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var theme=storedTheme==="light"||storedTheme==="dark"?storedTheme:systemTheme;root.dataset.theme=theme;root.style.colorScheme=theme;}catch(_){}})();`;
