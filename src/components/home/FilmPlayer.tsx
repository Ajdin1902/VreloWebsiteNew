"use client";

import { useState } from "react";
import type { HOME } from "@/lib/home";
import { KARTE } from "@/components/ki-agenten/felder";

// The homepage film waits with its poster and plays, with sound, only when the
// visitor presses play: no autoplay, the page is busy enough. The browser's own
// controls do the rest; the KI mark stands under the film, so it covers nothing.
export function FilmPlayer({ film }: { film: (typeof HOME)["hero"]["film"] }) {
  const [zeile, setZeile] = useState(film.untertitel[0][2]);

  return (
    <div>
      <video
        src={film.mp4}
        poster={film.poster}
        aria-label={film.beschreibung}
        playsInline
        controls
        preload="none"
        tabIndex={0}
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
      <div className="mt-3 flex min-h-11 items-center justify-end gap-4">
        <p className="text-xs text-stumm">{film.kennzeichnung}</p>
      </div>
    </div>
  );
}
