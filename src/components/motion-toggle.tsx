"use client";

import { AudioLines, Pause } from "lucide-react";

import { useMotionPreference } from "@/lib/motion";

export default function MotionToggle() {
  const { enabled, toggle } = useMotionPreference();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!enabled}
      title={
        enabled
          ? "Turn off animations and audio visualizer"
          : "Turn on animations and audio visualizer"
      }
      className="inline-flex items-center gap-1.5 rounded-md border border-line/40 bg-bg px-2.5 py-1 text-xs font-medium text-muted transition hover:border-line hover:text-fg"
    >
      {enabled ? (
        <AudioLines size={13} className="text-accent" aria-hidden="true" />
      ) : (
        <Pause size={13} aria-hidden="true" />
      )}
      <span>Motion: {enabled ? "On" : "Off"}</span>
    </button>
  );
}
