"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export const MOTION_STORAGE_KEY = "jateez:motion";
export const MOTION_ATTR = "data-motion";
export const MOTION_EVENT = "jateez:motion-change";

export type MotionState = "on" | "off";

export type VisualizerBar = {
  durationMs: number;
  delayMs: number;
  minScale: number;
  maxScale: number;
};

/** Deterministic FNV-1a 32-bit hash so every Spotify track gets a unique visualizer cadence. */
function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** Builds deterministic, musically shaped equalizer bars seeded by the playing track. */
export function buildTrackBars(seedKey: string, count: number): VisualizerBar[] {
  const baseSeed = hashString(seedKey);
  // Track-specific base tempo feel (between ~480ms and ~760ms per pulse)
  const tempoBase = 480 + (baseSeed % 280);
  const center = (count - 1) / 2;

  return Array.from({ length: count }, (_, index) => {
    const barSeed = hashString(`${seedKey}:${index}`);
    // Natural arch envelope: slightly taller energy near center, looser harmonics on edges
    const distFromCenter = center > 0 ? Math.abs(index - center) / center : 0;
    const envelope = 1 - distFromCenter * 0.35;

    const speedFactor = 0.72 + ((barSeed & 0xff) / 255) * 0.65;
    const durationMs = Math.round(tempoBase * speedFactor);
    const delayMs = -Math.round((((barSeed >>> 8) & 0xff) / 255) * durationMs);
    const minScale = Number((0.16 + (((barSeed >>> 16) & 0x3f) / 63) * 0.14).toFixed(2));
    const maxScale = Number(
      Math.min(1, (0.58 + (((barSeed >>> 22) & 0x3f) / 63) * 0.42) * envelope).toFixed(2),
    );

    return { durationMs, delayMs, minScale, maxScale };
  });
}

function getMotionSnapshot(): MotionState {
  if (typeof window === "undefined") return "on";
  try {
    const saved = window.localStorage.getItem(MOTION_STORAGE_KEY);
    if (saved === "on" || saved === "off") return saved;
  } catch {
    // Ignore storage errors (private browsing, restricted storage)
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
}

function getServerSnapshot(): MotionState {
  return "on";
}

function subscribeMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onStorage = (event: StorageEvent) => {
    if (event.key === MOTION_STORAGE_KEY) callback();
  };

  window.addEventListener(MOTION_EVENT, callback);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", callback);

  return () => {
    window.removeEventListener(MOTION_EVENT, callback);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", callback);
  };
}

/**
 * Shared site-wide motion preference (controls both page animations and the Spotify visualizer).
 * Defaults to respecting `prefers-reduced-motion` and persists user overrides in localStorage.
 */
export function useMotionPreference() {
  const motion = useSyncExternalStore(subscribeMotion, getMotionSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.setAttribute(MOTION_ATTR, motion);
  }, [motion]);

  const toggle = useCallback(() => {
    const next: MotionState = getMotionSnapshot() === "on" ? "off" : "on";
    document.documentElement.setAttribute(MOTION_ATTR, next);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(MOTION_EVENT));
  }, []);

  return { motion, enabled: motion === "on", toggle };
}
