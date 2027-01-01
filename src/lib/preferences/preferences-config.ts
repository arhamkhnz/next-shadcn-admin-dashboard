import { fontKeys } from "@/lib/fonts/registry";

import {
  CONTENT_LAYOUT_VALUES,
  NAVBAR_STYLE_VALUES,
  SIDEBAR_COLLAPSIBLE_VALUES,
  SIDEBAR_VARIANT_VALUES,
} from "./layout";
import { THEME_MODE_VALUES, THEME_PRESET_VALUES, THEME_RADIUS_VALUES } from "./theme";

export type PreferencePersistence = "none" | "client-cookie" | "server-cookie" | "localStorage";

type LayoutPersistence = Exclude<PreferencePersistence, "localStorage">;

type PreferenceDefinition<
  Values extends readonly string[],
  Persistence extends PreferencePersistence = PreferencePersistence,
> = {
  /** Allowed values for this preference. */
  values: Values;
  /** Used when the stored value is missing or invalid. Must be one of `values`. */
  defaultValue: Values[number];
  /**
   * - `client-cookie` writes a cookie in the browser.
   * - `server-cookie` writes a cookie through a Server Action.
   * - `localStorage` saves the value in the browser only.
   * - `none` resets the preference to its default on reload.
   */
  persistence: Persistence;
  /** The data attribute on `<html>` that holds the current value. */
  attribute: `data-${string}`;
};

/** Defines a preference that supports all four persistence modes. */
function definePreference<const Values extends readonly string[]>(definition: PreferenceDefinition<Values>) {
  return definition;
}

/**
 * Use for preferences that affect server-rendered layout, such as the sidebar variant and collapse mode.
 * Choose a cookie or `none` because the server cannot read `localStorage`.
 */
function defineSSRPreference<const Values extends readonly string[]>(
  definition: PreferenceDefinition<Values, LayoutPersistence>,
) {
  return definition;
}

export const PREFERENCE_REGISTRY = {
  theme_mode: definePreference({
    values: THEME_MODE_VALUES,
    defaultValue: "light",
    persistence: "client-cookie",
    attribute: "data-theme-mode",
  }),

  theme_preset: definePreference({
    values: THEME_PRESET_VALUES,
    defaultValue: "default",
    persistence: "client-cookie",
    attribute: "data-theme-preset",
  }),

  theme_radius: definePreference({
    values: THEME_RADIUS_VALUES,
    defaultValue: "default",
    persistence: "client-cookie",
    attribute: "data-theme-radius",
  }),

  font: definePreference({
    values: fontKeys,
    defaultValue: "geist",
    persistence: "client-cookie",
    attribute: "data-font",
  }),

  content_layout: definePreference({
    values: CONTENT_LAYOUT_VALUES,
    defaultValue: "centered",
    persistence: "client-cookie",
    attribute: "data-content-layout",
  }),

  navbar_style: definePreference({
    values: NAVBAR_STYLE_VALUES,
    defaultValue: "sticky",
    persistence: "client-cookie",
    attribute: "data-navbar-style",
  }),

  sidebar_variant: defineSSRPreference({
    values: SIDEBAR_VARIANT_VALUES,
    defaultValue: "sidebar",
    persistence: "client-cookie",
    attribute: "data-sidebar-variant",
  }),

  sidebar_collapsible: defineSSRPreference({
    values: SIDEBAR_COLLAPSIBLE_VALUES,
    defaultValue: "icon",
    persistence: "client-cookie",
    attribute: "data-sidebar-collapsible",
  }),
} as const;

export type PreferenceKey = keyof typeof PREFERENCE_REGISTRY;

export type PreferenceValueMap = {
  [K in PreferenceKey]: (typeof PREFERENCE_REGISTRY)[K]["values"][number];
};

export const PREFERENCE_KEYS = Object.freeze(Object.keys(PREFERENCE_REGISTRY) as PreferenceKey[]);

export const PREFERENCE_DEFAULTS = Object.fromEntries(
  PREFERENCE_KEYS.map((key) => [key, PREFERENCE_REGISTRY[key].defaultValue]),
) as PreferenceValueMap;

export function isPreferenceValue<K extends PreferenceKey>(key: K, value: unknown): value is PreferenceValueMap[K] {
  return PREFERENCE_REGISTRY[key].values.some((option) => option === value);
}

export function parsePreference<K extends PreferenceKey>(key: K, value: unknown): PreferenceValueMap[K] {
  return isPreferenceValue(key, value) ? value : PREFERENCE_DEFAULTS[key];
}
