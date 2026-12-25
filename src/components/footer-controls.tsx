"use client";

import { Moon, Sun } from "lucide-react";

import { openCommandPalette } from "@/components/command-palette";
import { useTheme } from "@/lib/theme";

export default function FooterControls() {
  const { isDark, toggle } = useTheme();

  return (
    <div className="flex items-center gap-2 border-l border-line/25 pl-3 text-muted">
      <button
        type="button"
        onClick={toggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="inline-flex size-7 items-center justify-center rounded-md transition hover:bg-tag hover:text-fg"
      >
        {isDark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
      </button>
      <button
        type="button"
        onClick={openCommandPalette}
        aria-label="Open command palette (Ctrl+K)"
        title="Quick commands (Ctrl+K)"
        className="rounded-md px-1.5 py-0.5 font-mono text-xs transition hover:bg-tag hover:text-fg"
      >
        ⌘K
      </button>
    </div>
  );
}
