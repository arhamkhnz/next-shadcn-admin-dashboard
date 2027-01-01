"use server";

import { cookies } from "next/headers";

import {
  isPreferenceValue,
  PREFERENCE_KEYS,
  PREFERENCE_REGISTRY,
  type PreferenceKey,
  type PreferenceValueMap,
} from "@/lib/preferences/preferences-config";

export async function setPreferenceCookie<K extends PreferenceKey>(
  key: K,
  value: PreferenceValueMap[K],
): Promise<void> {
  // TypeScript types aren't enforced at runtime, so validate incoming preferences.
  if (!PREFERENCE_KEYS.includes(key)) return;
  if (PREFERENCE_REGISTRY[key].persistence !== "server-cookie" || !isPreferenceValue(key, value)) return;

  const cookieStore = await cookies();
  cookieStore.set(key, value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}
