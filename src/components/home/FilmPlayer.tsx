"use client";

import { useEffect, useRef, useState } from "react";
import type { HOME } from "@/lib/home";
import { KARTE } from "@/components/ki-agenten/felder";

// The homepage film: silent and repeating while in view, „Mit Ton ansehen“
// starts it from the beginning. The browser's own controls do the rest. The
// button and the KI mark stand under the film, so the controls cover neither.
export function FilmPlayer({ film }: { film: (typeof HOME)["hero"]["film"] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mitTon, setMitTon] = useState(false);
  const [zeile, setZeile] = useState(film.untertitel[0][2]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Whether the film should run when it is in view: the visitor's own pause stays a pause.
    let laeuft = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === inView) return;
        inView = entry.isIntersecting;
        if (inView) {
          if (laeuft) void el.play().catch(() => {});
        } else {
          laeuft = !el.paused;
          el.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function starteMitTon() {
    const el = ref.current;
    if (!el) return;
    el.currentTime = 0;
    el.muted = false;
    void el.play().catch(() => {});
    el.focus();
    setMitTon(true);
  }

  return (
    <div>
      <video
        ref={ref}
        src={film.mp4}
        poster={film.poster}
        aria-label={film.beschreibung}
        muted
        loop
        playsInline
        controls
        preload="none"
        tabIndex={0}
        onVolumeChange={(e) => setMitTon(!e.currentTarget.muted)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setZeile(film.untertitel.find(([von, bis]) => t >= von && t < bis)?.[2] ?? "");
        }}
        className={`${KARTE} aspect-video w-full bg-tiefes-wasser object-cover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier`}
      />
      {/* Phones only: the burnt-in captions are about 8 px there. Hidden from screen readers, the film's label tells the story. */}
      <p aria-hidden data-untertitel className="mt-3 flex min-h-14 items-center justify-center text-balance text-center text-lg font-bold leading-snug sm:hidden">
        {zeile}
      </p>
      <div className="mt-3 flex min-h-11 items-center justify-between gap-4">
        {mitTon ? (
          <span />
        ) : (
          <button
            type="button"
            onClick={starteMitTon}
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-tiefes-wasser/25 px-4 text-sm font-bold transition-colors hover:bg-gletscher focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4z" />
              <path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
            </svg>
            {film.ton}
          </button>
        )}
        <p className="text-xs text-stumm">{film.kennzeichnung}</p>
      </div>
    </div>
  );
}
