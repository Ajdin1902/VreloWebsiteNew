"use client";
// src/components/ratgeber/KategorieFilter.tsx
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { RATGEBER_SEITE } from "@/lib/ratgeberSeite";

export type FilterItem = { key: string; kategorie?: string; card: ReactNode };

const ALLE = "Alle";
/** Small cards under the newest article before „Alle zeigen“. */
const ZUERST = 6;

// The filter row above the Ratgeber list (Ajdin 2026-10-20). The cards are
// rendered on the server (they read the article module, which uses fs) and
// arrive here as nodes; this component only decides which ones show. Under
// „Alle“ the newest article stands big on top and the older ones wait behind a
// button, but every link stays in the page for search engines.
export function KategorieFilter({ kategorien, items, neuester }: { kategorien: string[]; items: FilterItem[]; neuester: ReactNode }) {
  const [active, setActive] = useState(ALLE);
  const [ganz, setGanz] = useState(false);
  const liste = useRef<HTMLUListElement>(null);
  const options = [
    { label: ALLE, count: items.length },
    ...kategorien.map((k) => ({ label: k, count: items.filter((i) => i.kategorie === k).length })),
  ].filter((o) => o.count > 0);
  const alle = active === ALLE;
  const karten = alle ? items.slice(1) : items.filter((i) => i.kategorie === active);
  const gekuerzt = alle && !ganz && karten.length > ZUERST;

  function zeigeAlle() {
    flushSync(() => setGanz(true));
    // The button is gone now: put the keyboard on the first article it revealed.
    liste.current?.children[ZUERST]?.querySelector("a")?.focus();
  }

  return (
    <div>
      <div role="group" aria-label="Nach Thema filtern" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.label === active;
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(o.label)}
              className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier ${
                on ? "bg-tiefes-wasser text-papier" : "border border-tiefes-wasser/25 hover:border-vrelo-petrol hover:text-vrelo-petrol"
              }`}
            >
              {o.label}
              <span className="ml-2 font-normal">{o.count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {gekuerzt ? ZUERST + 1 : karten.length + (alle ? 1 : 0)} Artikel
      </p>
      {alle ? <div className="mt-6">{neuester}</div> : null}
      <ul ref={liste} className={`grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 ${alle ? "mt-3 sm:mt-4" : "mt-6"}`}>
        {karten.map((i, n) => (
          <li key={i.key} hidden={gekuerzt && n >= ZUERST}>
            {i.card}
          </li>
        ))}
      </ul>
      {gekuerzt ? (
        <button
          type="button"
          onClick={zeigeAlle}
          className="mt-6 inline-flex min-h-12 items-center rounded-lg border-2 border-tiefes-wasser px-5 font-semibold transition-colors hover:bg-tiefes-wasser hover:text-papier focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier"
        >
          {RATGEBER_SEITE.alle(items.length)}
        </button>
      ) : null}
    </div>
  );
}
