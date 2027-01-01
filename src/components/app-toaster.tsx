"use client";

import { Toaster } from "@/components/ui/sonner";
import { usePreferencesStore } from "@/stores/preferences/preferences-provider";

export function AppToaster() {
  // Without a next-themes provider, Toaster defaults to the OS theme, which can differ from the app's theme.
  const theme = usePreferencesStore((state) => state.resolvedThemeMode);

  return <Toaster theme={theme} />;
}
