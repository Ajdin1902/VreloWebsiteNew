"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { NavMenuEntry } from "@/lib/nav";

const linkFocus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-papier focus-visible:ring-vrelo-petrol";

// A desktop dropdown. With a hub (Leistungen) the label stays a link and a separate
// toggle opens the panel; without one (Gut zu wissen) the label itself is the toggle.
// Click/keyboard, never hover-only. Escape closes and returns focus to the toggle;
// a click outside or focus leaving closes it.
export function NavMenu({ menu, pathname }: { menu: NavMenuEntry; pathname: string | null }) {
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

  const panelId = `${menu.id}-menu`;
  const inSection = [menu.href, ...menu.items.map((i) => i.href)].some((h) => h && (pathname === h || pathname?.startsWith(`${h}/`)));
  const tone = inSection ? "font-semibold text-vrelo-petrol" : "text-tinte";
  const chevron = (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}>
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1">
      {menu.href ? (
        <>
          <Link
            href={menu.href}
            onClick={() => setOpen(false)}
            aria-current={pathname === menu.href ? "page" : undefined}
            className={`text-sm transition-colors hover:text-vrelo-petrol ${linkFocus} ${tone}`}
          >
            {menu.label}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label={`${menu.label}-Menü`}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className={`p-1 text-tinte hover:text-vrelo-petrol ${linkFocus}`}
          >
            {chevron}
          </button>
        </>
      ) : (
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className={`flex items-center gap-1 text-sm transition-colors hover:text-vrelo-petrol ${linkFocus} ${tone}`}
        >
          {menu.label}
          {chevron}
        </button>
      )}

      {open ? (
        <ul id={panelId} className="absolute left-0 top-full z-50 mt-4 w-72 rounded-2xl border border-faden bg-papier p-3 shadow-deepwater">
          {menu.items.map((l) => (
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
