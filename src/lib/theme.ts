"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import { THEME_ATTR, THEME_EVENT, THEME_STORAGE_KEY } from "@/lib/theme-constants";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

function readStoredTheme(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch {
    // Ignore storage errors
  }
  return "system";
}

function resolveTheme(pref: ThemePreference): ResolvedTheme {
  if (pref === "light" || pref === "dark") return pref;
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getResolvedSnapshot(): ResolvedTheme {
  return resolveTheme(readStoredTheme());
}

function getServerSnapshot(): ResolvedTheme {
  return "light";
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) callback();
  };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", callback);
  };
}

function applyThemeToDocument(pref: ThemePreference) {
  if (pref === "system") {
    document.documentElement.removeAttribute(THEME_ATTR);
  } else {
    document.documentElement.setAttribute(THEME_ATTR, pref);
  }
}

export function useTheme() {
  const resolved = useSyncExternalStore(subscribeTheme, getResolvedSnapshot, getServerSnapshot);

  useEffect(() => {
    applyThemeToDocument(readStoredTheme());
  }, []);

  const setTheme = useCallback((next: ThemePreference) => {
    applyThemeToDocument(next);
    try {
      if (next === "system") {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggle = useCallback(() => {
    const current = getResolvedSnapshot();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return { resolved, isDark: resolved === "dark", setTheme, toggle };
}
