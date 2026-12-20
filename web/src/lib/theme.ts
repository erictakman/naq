export type Theme = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export const THEME_VALUES: Theme[] = ["dark", "light", "system"];
export const THEME_STORAGE_KEY = "theme";
export const COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";

export function isTheme(value: string | null): value is Theme {
  if (value === null) {
    return false;
  }

  return THEME_VALUES.includes(value as Theme);
}

export function getSystemTheme(): ResolvedTheme {
  if (
    typeof window !== "undefined" &&
    window.matchMedia(COLOR_SCHEME_QUERY).matches
  ) {
    return "dark";
  }

  return "light";
}

/**
 * The theme a toggle switches to. "system" flips whatever the OS is showing.
 */
export function getToggledTheme(currentTheme: Theme): ResolvedTheme {
  if (currentTheme === "dark") {
    return "light";
  }

  if (currentTheme === "light") {
    return "dark";
  }

  if (getSystemTheme() === "dark") {
    return "light";
  }

  return "dark";
}

/**
 * Reads the persisted theme. Safe to call while rendering on the server, where
 * there is no `localStorage` (Node exposes the global but throws on access
 * unless `--localstorage-file` is passed).
 */
export function readStoredTheme(
  storageKey: string,
  fallback: Theme = "system"
): Theme {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const storedTheme = window.localStorage.getItem(storageKey);
    if (isTheme(storedTheme)) {
      return storedTheme;
    }
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }

  return fallback;
}

export function writeStoredTheme(storageKey: string, theme: Theme) {
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // Persisting is best effort.
  }
}

export function applyThemeClass(theme: Theme) {
  const root = document.documentElement;
  const resolvedTheme = theme === "system" ? getSystemTheme() : theme;

  root.classList.remove("light", "dark");
  root.classList.add(resolvedTheme);
  root.style.colorScheme = resolvedTheme;
}

/**
 * Blocking script injected into `<head>` so the theme class is on `<html>`
 * before the first paint. Without it the server-rendered markup is always
 * unthemed and the page flashes light before hydration applies the class.
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(
  THEME_STORAGE_KEY
)};var t=null;try{t=localStorage.getItem(k)}catch(e){}if(t!=="dark"&&t!=="light"){t=matchMedia(${JSON.stringify(
  COLOR_SCHEME_QUERY
)}).matches?"dark":"light"}var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(t);r.style.colorScheme=t}catch(e){}})()`;
