"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { leistungenMenu } from "@/lib/nav";

const linkFocus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-papier focus-visible:ring-vrelo-petrol";

// Desktop „Leistungen“: the label stays a link to the hub, a separate toggle
// opens the three services (click/keyboard, never hover-only). Escape closes and
// returns focus to the toggle; a click outside or focus leaving closes it.
export function LeistungenMenu({ pathname }: { pathname: string | null }) {
  // The panel remembers the route it was opened on, so it is closed on any
  // other route: the Header persists across client navigation, and a stale
  // open panel would cover the top of the new page. Derived, not an effect.
  const [openOn, setOpenOn] = useState<string | null | undefined>(undefined);
  const open = openOn !== undefined && openOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) => {
    const value = typeof next === "function" ? next(open) : next;
    setOpenOn(value ? pathname : undefined);
  };
  const wrapRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => !wrapRef.current?.contains(e.target as Node);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(undefined);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (outside(e)) setOpenOn(undefined);
    };
    const onFocus = (e: FocusEvent) => {
      if (outside(e)) setOpenOn(undefined);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  const inSection = pathname?.startsWith("/leistungen") ?? false;

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1">
      <Link
        href="/leistungen"
        onClick={() => setOpen(false)}
        aria-current={pathname === "/leistungen" ? "page" : undefined}
        className={`text-sm transition-colors hover:text-vrelo-petrol ${linkFocus} ${inSection ? "font-semibold text-vrelo-petrol" : "text-tinte"}`}
      >
        Leistungen
      </Link>
      <button
        ref={toggleRef}
        type="button"
        aria-label="Leistungen-Menü"
        aria-expanded={open}
        aria-controls="leistungen-menu"
        onClick={() => setOpen((o) => !o)}
        className={`p-1 text-tinte hover:text-vrelo-petrol ${linkFocus}`}
      >
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {open ? (
        <ul id="leistungen-menu" className="absolute left-0 top-full z-50 mt-4 w-72 rounded-2xl border border-faden bg-papier p-3 shadow-deepwater">
          {leistungenMenu.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`block px-3 py-2.5 font-semibold text-tiefes-wasser hover:text-vrelo-petrol aria-[current=page]:text-vrelo-petrol ${linkFocus}`}
              >
                {l.label}
                <span className="block text-sm font-normal text-tinte">{l.kurz}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
