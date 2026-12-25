"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const QUIPS = [
  "lgtm 👍",
  "works on my machine",
  "git push --force (jk)",
  "one more bug...",
  "deploying...",
  "0 warnings, 0 errors",
  "brb, checking logs",
] as const;

const BUBBLE_MS = 2200;

export default function BearAvatar() {
  const [quipIndex, setQuipIndex] = useState<number | null>(null);
  const [squishKey, setSquishKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handlePoke = () => {
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % QUIPS.length));
    setSquishKey((prev) => prev + 1);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setQuipIndex(null);
      timerRef.current = null;
    }, BUBBLE_MS);
  };

  return (
    <div className="relative mx-auto shrink-0 md:mx-0">
      {quipIndex !== null && (
        <output
          key={`bubble-${squishKey}`}
          aria-live="polite"
          className="animate-pop pointer-events-none absolute -top-11 left-1/2 z-10 -translate-x-1/2 rounded-md border-2 border-line bg-surface px-2.5 py-1 font-mono text-xs font-semibold whitespace-nowrap text-fg shadow-brutal-sm"
        >
          {QUIPS[quipIndex]}
          <span
            aria-hidden="true"
            className="absolute -bottom-[7px] left-1/2 size-2.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-line bg-surface"
          />
        </output>
      )}

      <button
        type="button"
        onClick={handlePoke}
        aria-label="Poke the bear avatar"
        className={`block size-44 overflow-hidden rounded-2xl border-2 border-line bg-bg shadow-brutal transition duration-200 hover:-rotate-2 md:size-52 ${
          squishKey > 0 ? "animate-squish" : ""
        }`}
        key={`bear-${squishKey}`}
      >
        <Image
          src="/avatar.jpg"
          alt="Hand-painted Chiikawa-style watercolor illustration of a determined little bear in a cobalt-blue hoodie furiously typing on a laptop beside a steaming mug of coffee"
          width={208}
          height={208}
          priority
          className="size-full object-cover"
        />
      </button>
    </div>
  );
}
