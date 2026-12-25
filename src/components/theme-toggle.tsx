"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/lib/theme";

export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex size-9 shrink-0 items-center justify-center rounded-md border-2 border-line bg-surface text-fg shadow-brutal-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:scale-95"
    >
      {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}
