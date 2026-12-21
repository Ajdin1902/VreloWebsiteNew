"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { navEntries, isMenu } from "@/lib/nav";
import { BrandLockup } from "@/components/BrandLockup";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { CHECK_SRC } from "@/lib/prozessCheckCta";

// Mobile-only navigation: a burger that opens a full-screen tiefes-wasser drawer.
// Hidden at lg+ (the desktop nav in Header takes over). a11y: aria-expanded,
// role=dialog + aria-modal, Esc to close, focus moves in and returns to the
// trigger, body scroll locked while open. The open transition is motion-safe.
//
// The drawer is portaled to document.body: the Header uses backdrop-blur, and
// an element with backdrop-filter becomes the containing block for fixed-position
// descendants. Without the portal, `fixed inset-0` would size to the header bar
// (~64px) instead of the viewport, so the links would overflow with no
// background behind them (the "transparent drawer" bug).
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus(); // back to the burger after closing, never on page load
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Menü öffnen"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen(true)}
        className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] rounded-sm p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-papier focus-visible:ring-vrelo-petrol"
      >
        <span className="block h-0.5 w-6 bg-tiefes-wasser" />
        <span className="block h-0.5 w-6 bg-tiefes-wasser" />
        <span className="block h-0.5 w-6 bg-tiefes-wasser" />
      </button>

      {open
        ? createPortal(
            <div
          id="mobile-nav-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Hauptnavigation"
          tabIndex={-1}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-tiefes-wasser px-6 py-5 text-gletscher motion-safe:animate-[fade-in_180ms_ease-out] focus:outline-none"
        >
          <div className="flex items-center justify-between">
            <BrandLockup variant="paper" />
            <button
              type="button"
              aria-label="Menü schließen"
              onClick={() => setOpen(false)}
              className="rounded-sm p-2 text-2xl leading-none text-gletscher focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
            >
              ✕
            </button>
          </div>

          <ul className="mt-10 flex flex-col gap-1">
            {navEntries.map((l) => (
              <li key={l.label}>
                {"href" in l && l.href ? (
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-sm py-3 text-lg text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
                  >
                    {l.label}
                  </Link>
                ) : (
                  // A menu without a hub page (Gut zu wissen): a group heading, never a dead link.
                  <p id={isMenu(l) ? `${l.id}-titel` : undefined} className="pb-1 pt-5 text-xs font-bold uppercase tracking-widest text-stein">
                    {l.label}
                  </p>
                )}
                {isMenu(l) ? (
                  <ul aria-labelledby={l.href ? undefined : `${l.id}-titel`} className="mb-2 ml-1 border-l border-gletscher/25 pl-4">
                    {l.items.map((it) => (
                      <li key={it.href}>
                        <Link
                          href={it.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-sm py-2 text-base text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
                        >
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>

          {/* The click bubbles up from the link, so the drawer closes on the way to /kontakt. */}
          <div className="mt-auto pt-8" onClick={() => setOpen(false)}>
            <KontaktButton src={CHECK_SRC.header} tone="dark" />
          </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
