import { PREFERENCE_REGISTRY, type PreferencePersistence } from "@/lib/preferences/preferences-config";

// Keep this function self-contained. The inline script gets only its source and the registry.
function initializePreferences(registry: typeof PREFERENCE_REGISTRY) {
  const root = document.documentElement;
  let cookies: string[] | undefined;

  for (const [key, definition] of Object.entries(registry)) {
    let stored: string | null = null;

    try {
      // Allow all supported persistence modes, even those currently unused.
      switch (definition.persistence as PreferencePersistence) {
        case "none":
          break;
        case "localStorage":
          stored = window.localStorage.getItem(key);
          break;
        case "client-cookie":
        case "server-cookie": {
          cookies ??= document.cookie.split(/;\s*/);
          const prefix = `${key}=`;
          const cookie = cookies.find((entry) => entry.startsWith(prefix));
          if (cookie) stored = decodeURIComponent(cookie.slice(prefix.length));
          break;
        }
      }
    } catch {
      // Ignore storage errors and use the default value.
    }

    const value = definition.values.find((option) => option === stored) ?? definition.defaultValue;
    root.setAttribute(definition.attribute, value);
  }

  const mode = root.getAttribute(registry.theme_mode.attribute);
  const systemDark = mode === "system" && window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  const dark = mode === "dark" || Boolean(systemDark);

  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

const registry = JSON.stringify(PREFERENCE_REGISTRY).replace(/</g, "\\u003c");
const code = `(${initializePreferences.toString()})(${registry});`;

export function ThemeBootScript() {
  // biome-ignore lint/security/noDangerouslySetInnerHtml: Inline local code and escaped registry data before hydration.
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
