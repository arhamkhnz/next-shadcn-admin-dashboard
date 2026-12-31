"use server";

import { cookies } from "next/headers";

import {
  getPreferencePersistence,
  isPreferenceValue,
  PREFERENCE_DEFAULTS,
  PREFERENCE_KEYS,
  type PreferenceKey,
  type PreferenceValueMap,
  parsePreference,
} from "@/lib/preferences/preferences-config";

export async function getValueFromCookie(key: string): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(key)?.value;
}

export async function setPreferenceCookie<K extends PreferenceKey>(
  key: K,
  value: PreferenceValueMap[K],
): Promise<void> {
  // Server Action arguments can bypass the client's TypeScript checks.
  if (!PREFERENCE_KEYS.includes(key)) return;
  if (getPreferencePersistence(key) !== "server-cookie" || !isPreferenceValue(key, value)) return;

  const cookieStore = await cookies();
  cookieStore.set(key, value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function getPreference<K extends PreferenceKey>(key: K): Promise<PreferenceValueMap[K]> {
  const persistence = getPreferencePersistence(key);

  if (persistence !== "client-cookie" && persistence !== "server-cookie") {
    return PREFERENCE_DEFAULTS[key];
  }

  return parsePreference(key, await getValueFromCookie(key));
}
