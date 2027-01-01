import { type ResolvedThemeMode, THEME_MODE_VALUES, type ThemeMode } from "./theme";

export function getNextThemeMode(mode: ThemeMode): ThemeMode {
  const index = THEME_MODE_VALUES.indexOf(mode);
  return THEME_MODE_VALUES[(index + 1) % THEME_MODE_VALUES.length];
}

function resolveThemeMode(mode: ThemeMode): ResolvedThemeMode {
  if (mode === "system") {
    const prefersDark = typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    return prefersDark ? "dark" : "light";
  }
  return mode === "dark" ? "dark" : "light";
}

export function applyThemeMode(mode: ThemeMode): ResolvedThemeMode {
  const resolved = resolveThemeMode(mode);
  const doc = document.documentElement;
  doc.setAttribute("data-theme-mode", mode);
  doc.classList.add("disable-transitions");
  doc.classList.toggle("dark", resolved === "dark");
  doc.style.colorScheme = resolved;
  requestAnimationFrame(() => {
    doc.classList.remove("disable-transitions");
  });
  return resolved;
}

export function subscribeToSystemTheme(onChange: (mode: ResolvedThemeMode) => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const media = window.matchMedia?.("(prefers-color-scheme: dark)");
  if (!media) return () => undefined;

  const listener = () => onChange(media.matches ? "dark" : "light");

  media.addEventListener("change", listener);
  // Catch any system theme change between the boot script and hydration.
  listener();

  return () => {
    media.removeEventListener("change", listener);
  };
}
