"use client";

import { AudioLines, History, Music, Pause } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useMemo, useState } from "react";

import { EXTERNAL_LINK_PROPS } from "@/data/site";
import { buildTrackBars, useVisualizerPreference } from "@/lib/motion";
import type { Track } from "@/lib/spotify";

const PILL_BASE =
  "flex h-9 min-w-0 max-w-44 items-center overflow-hidden rounded-md border-2 border-line bg-surface text-xs sm:max-w-56 sm:text-sm md:max-w-64";

const AMBIENT_BAR_COUNT = 44;
const PILL_BAR_COUNT = 4;

type EqBarStyle = CSSProperties & {
  "--eq-duration": string;
  "--eq-delay": string;
  "--eq-min": number;
  "--eq-max": number;
};

export default function NowPlayingPill({ track }: { track: Track }) {
  const { enabled, toggle } = useVisualizerPreference();
  const isPlaying = track.status === "playing";
  const seedKey = `${track.id}:${track.title}:${track.artist}`;

  const pillBars = useMemo(() => buildTrackBars(seedKey, PILL_BAR_COUNT), [seedKey]);
  const ambientBars = useMemo(
    () => buildTrackBars(`${seedKey}:ambient`, AMBIENT_BAR_COUNT),
    [seedKey],
  );

  const hasDuration = Boolean(
    isPlaying && track.durationMs && track.durationMs > 0 && track.progressMs !== undefined,
  );
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (!enabled || !hasDuration) return;
    const timer = window.setInterval(() => {
      setElapsedMs((prev) => prev + 1000);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [enabled, hasDuration]);

  const progress =
    hasDuration && track.durationMs
      ? Math.min(1, Math.max(0, ((track.progressMs ?? 0) + elapsedMs) / track.durationMs))
      : null;

  return (
    <>
      <div className={`${PILL_BASE} relative transition hover:border-accent`}>
        <a
          href={track.url}
          {...EXTERNAL_LINK_PROPS}
          title={`${isPlaying ? "Now playing" : "Last played"}: ${track.title} · ${track.artist}`}
          className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-1"
        >
          {track.albumImageUrl ? (
            <Image
              src={track.albumImageUrl}
              alt=""
              width={20}
              height={20}
              className={`shrink-0 rounded-sm ${isPlaying ? "" : "opacity-80"}`}
            />
          ) : (
            <Music size={15} className="shrink-0" aria-hidden="true" />
          )}

          {isPlaying ? (
            <span
              aria-hidden="true"
              className="flex h-3.5 shrink-0 items-end gap-[2px]"
              data-visualizer={enabled ? "active" : "paused"}
            >
              {pillBars.map((bar, index) => (
                <span
                  key={index}
                  className="eq-bar w-[2.5px] rounded-full bg-accent"
                  style={
                    {
                      height: "100%",
                      "--eq-duration": `${bar.durationMs}ms`,
                      "--eq-delay": `${bar.delayMs}ms`,
                      "--eq-min": bar.minScale,
                      "--eq-max": bar.maxScale,
                    } as EqBarStyle
                  }
                />
              ))}
            </span>
          ) : (
            <History size={13} className="shrink-0 text-muted" aria-hidden="true" />
          )}

          <span className="truncate">
            <span className="sr-only">
              {isPlaying ? "Now playing on Spotify: " : "Last played on Spotify: "}
            </span>
            <span className="font-medium">{track.title}</span>
            <span className="text-muted"> · {track.artist}</span>
          </span>
        </a>

        {isPlaying && (
          <button
            type="button"
            onClick={toggle}
            aria-pressed={!enabled}
            aria-label={enabled ? "Turn off audio visualizer" : "Turn on audio visualizer"}
            title={enabled ? "Turn off audio visualizer" : "Turn on audio visualizer"}
            className="flex h-full shrink-0 cursor-pointer items-center justify-center border-l-2 border-line bg-tag/70 px-2 text-muted transition hover:bg-tag hover:text-fg active:scale-95"
          >
            {enabled ? (
              <Pause size={12} aria-hidden="true" />
            ) : (
              <AudioLines size={12} aria-hidden="true" />
            )}
          </button>
        )}

        {progress !== null && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-line/10"
          >
            <span
              className="block h-full origin-left bg-accent transition-transform duration-1000 ease-linear"
              style={{ transform: `scaleX(${progress.toFixed(4)})` }}
            />
          </span>
        )}
      </div>

      {isPlaying && enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-0 flex h-2 items-end justify-between overflow-hidden opacity-45"
        >
          {ambientBars.map((bar, index) => (
            <span
              key={index}
              className="eq-bar h-full w-[3px] shrink-0 rounded-t-full bg-accent"
              style={
                {
                  "--eq-duration": `${Math.round(bar.durationMs * 1.15)}ms`,
                  "--eq-delay": `${bar.delayMs}ms`,
                  "--eq-min": bar.minScale,
                  "--eq-max": bar.maxScale,
                } as EqBarStyle
              }
            />
          ))}
        </div>
      )}
    </>
  );
}
