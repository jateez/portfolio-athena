"use client";

import {
  ArrowUpRight,
  AudioLines,
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  FolderGit2,
  Home,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ROUTES, site, socialLinks } from "@/data/site";
import { useVisualizerPreference } from "@/lib/motion";
import { useTheme } from "@/lib/theme";

type CommandGroup = "Navigate" | "Actions" | "Links";

type CommandItem = {
  id: string;
  label: string;
  hint?: string;
  group: CommandGroup;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
};

export const COMMAND_PALETTE_EVENT = "jateez:command-palette-open";

export function openCommandPalette() {
  window.dispatchEvent(new Event(COMMAND_PALETTE_EVENT));
}

export default function CommandPalette() {
  const router = useRouter();
  const { isDark, toggle: toggleTheme } = useTheme();
  const { enabled: visualizerOn, toggle: toggleVisualizer } = useVisualizerPreference();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openModal = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setActiveIndex(0);
          }
          return !prev;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_EVENT, openModal);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_EVENT, openModal);
    };
  }, [openModal]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const openExternal = (url: string) => {
      window.open(url, "_blank", "noopener,noreferrer");
      close();
    };

    const go = (href: string) => {
      router.push(href);
      close();
    };

    const copyEmail = () => {
      navigator.clipboard?.writeText(site.email).catch(() => {});
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        close();
      }, 650);
    };

    return [
      {
        id: "nav-home",
        label: "About",
        hint: ROUTES.home,
        group: "Navigate",
        keywords: "home about bio start",
        icon: <Home size={15} aria-hidden="true" />,
        run: () => go(ROUTES.home),
      },
      {
        id: "nav-projects",
        label: "Projects",
        hint: ROUTES.projects,
        group: "Navigate",
        keywords: "work portfolio code apps",
        icon: <FolderGit2 size={15} aria-hidden="true" />,
        run: () => go(ROUTES.projects),
      },
      {
        id: "nav-experiences",
        label: "Experiences",
        hint: ROUTES.experiences,
        group: "Navigate",
        keywords: "career work history bri bangkit",
        icon: <Briefcase size={15} aria-hidden="true" />,
        run: () => go(ROUTES.experiences),
      },
      {
        id: "action-email",
        label: copied ? "Copied email!" : "Copy email address",
        hint: site.email,
        group: "Actions",
        keywords: "contact mail email copy",
        icon: copied ? (
          <Check size={15} className="text-accent" aria-hidden="true" />
        ) : (
          <Copy size={15} aria-hidden="true" />
        ),
        run: copyEmail,
      },
      {
        id: "action-theme",
        label: isDark ? "Switch to light mode" : "Switch to dark mode",
        hint: isDark ? "Light" : "Dark",
        group: "Actions",
        keywords: "theme dark light appearance color mode",
        icon: isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />,
        run: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: "action-visualizer",
        label: visualizerOn ? "Turn off audio visualizer" : "Turn on audio visualizer",
        hint: visualizerOn ? "On" : "Off",
        group: "Actions",
        keywords: "spotify audio music visualizer bars pause",
        icon: <AudioLines size={15} aria-hidden="true" />,
        run: () => {
          toggleVisualizer();
          close();
        },
      },
      {
        id: "action-resume",
        label: "Download resume",
        hint: "CV",
        group: "Actions",
        keywords: "cv resume pdf download",
        icon: <Download size={15} aria-hidden="true" />,
        run: () => openExternal(site.cvUrl),
      },
      ...socialLinks
        .filter((link) => !link.href.startsWith("mailto:"))
        .map((link) => ({
          id: `social-${link.label}`,
          label: `Open ${link.label}`,
          hint: "External",
          group: "Links" as const,
          keywords: `social ${link.label} ${link.href}`,
          icon: <ArrowUpRight size={15} aria-hidden="true" />,
          run: () => openExternal(link.href),
        })),
      {
        id: "link-credly",
        label: "Google Cloud Associate Cloud Engineer",
        hint: "Credly",
        group: "Links",
        keywords: "gcp google cloud certification badge credly",
        icon: <Award size={15} aria-hidden="true" />,
        run: () => openExternal(site.credlyUrl),
      },
    ];
  }, [close, copied, isDark, router, toggleTheme, toggleVisualizer, visualizerOn]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  const clampedIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown" || (event.ctrlKey && event.key.toLowerCase() === "n")) {
      event.preventDefault();
      if (filtered.length > 0) setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp" || (event.ctrlKey && event.key.toLowerCase() === "p")) {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[clampedIndex]?.run();
    }
  };

  if (!open) return null;

  return (
    <dialog
      open
      aria-label="Command palette"
      className="fixed inset-0 z-50 m-0 flex h-screen max-h-none w-screen max-w-none items-start justify-center border-0 bg-transparent p-0 px-4 pt-[14vh]"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close command palette"
        onClick={close}
        className="fixed inset-0 cursor-default bg-fg/35 backdrop-blur-[2px]"
      />
      <div className="animate-enter relative z-10 w-full max-w-lg overflow-hidden rounded-xl border-2 border-line bg-surface shadow-brutal">
        <div className="flex items-center gap-2.5 border-b-2 border-line px-3.5 py-3">
          <Search size={16} className="shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Type a command or jump to a page…"
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close command palette"
            className="rounded-md border border-line/40 p-1 text-muted transition hover:border-line hover:text-fg"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-muted">No matching commands.</li>
          ) : (
            filtered.map((item, index) => {
              const isSelected = index === clampedIndex;
              const prevGroup = index > 0 ? filtered[index - 1]?.group : null;
              return (
                <li key={item.id}>
                  {item.group !== prevGroup && (
                    <div className="px-2.5 pt-2 pb-1 font-heading text-[11px] font-bold tracking-wider text-muted uppercase">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    aria-current={isSelected ? "true" : undefined}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between gap-3 rounded-md border-2 px-2.5 py-2 text-left text-sm transition ${
                      isSelected
                        ? "border-line bg-accent text-accent-fg shadow-brutal-sm"
                        : "border-transparent text-fg hover:bg-tag"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5 font-medium">
                      <span className="shrink-0">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.hint && (
                      <span
                        className={`shrink-0 font-mono text-[11px] ${
                          isSelected ? "text-accent-fg/80" : "text-muted"
                        }`}
                      >
                        {item.hint}
                      </span>
                    )}
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t-2 border-line bg-tag/60 px-3.5 py-2 text-[11px] text-muted">
          <span>↑↓ or Ctrl+N/P to navigate · Enter to select</span>
          <kbd className="rounded border border-line/40 bg-surface px-1.5 py-0.5 font-mono text-[10px]">
            Esc
          </kbd>
        </div>
      </div>
    </dialog>
  );
}
