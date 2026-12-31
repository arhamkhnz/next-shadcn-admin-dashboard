"use client";

import { createContext, use, useEffect, useState } from "react";

import { type StoreApi, useStore } from "zustand";

import {
  PREFERENCE_KEYS,
  PREFERENCE_REGISTRY,
  type PreferenceValueMap,
  parsePreference,
} from "@/lib/preferences/preferences-config";
import { applyThemeMode, subscribeToSystemTheme } from "@/lib/preferences/theme-utils";

import { createPreferencesStore, type PreferencesState } from "./preferences-store";

const PreferencesStoreContext = createContext<StoreApi<PreferencesState> | null>(null);

function readDomPreferences(): PreferenceValueMap {
  const root = document.documentElement;

  return Object.fromEntries(
    PREFERENCE_KEYS.map((key) => {
      const { attribute } = PREFERENCE_REGISTRY[key];
      const value = root.getAttribute(attribute);

      return [key, parsePreference(key, value)];
    }),
  ) as PreferenceValueMap;
}

export function PreferencesStoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(() => createPreferencesStore());

  useEffect(() => {
    store.setState({
      values: readDomPreferences(),
      resolvedThemeMode: document.documentElement.classList.contains("dark") ? "dark" : "light",
      isSynced: true,
    });
  }, [store]);

  useEffect(() => {
    return subscribeToSystemTheme((systemMode) => {
      const { values, resolvedThemeMode } = store.getState();
      if (values.theme_mode !== "system" || resolvedThemeMode === systemMode) return;

      store.setState({ resolvedThemeMode: applyThemeMode("system") });
    });
  }, [store]);

  return <PreferencesStoreContext.Provider value={store}>{children}</PreferencesStoreContext.Provider>;
}

export function usePreferencesStore<T>(selector: (state: PreferencesState) => T): T {
  const store = use(PreferencesStoreContext) as StoreApi<PreferencesState> | null;
  if (!store) throw new Error("Missing PreferencesStoreProvider");
  return useStore(store, selector);
}
