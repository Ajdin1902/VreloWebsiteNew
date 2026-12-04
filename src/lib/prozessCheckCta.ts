// src/lib/prozessCheckCta.ts
//
// The Prozess-Check began as the site's front door (spec 2026-09-26,
// docs/superpowers/specs/2026-09-26-prozess-check-front-door-design.md).
// Since 2026-12-02 the header and the homepage book the Erstgespräch (kontaktHref).
// On the other pages the front door since 2026-11-11 is /vorlagen (the
// Prozess-Check is its first card); each CTA carries its own ?src= slug, which the
// Prozess-Check page writes into the Cal booking notes and the result e-mail, so each booked
// call shows the button it came from. Components hold no German.

import { normalizeSource } from "@/lib/source";

export const CHECK_SRC = {
  header: "header",
  homeHero: "home-hero",
  homeClose: "home-close",
  homeWeg: "home-weg",
  leistungen: "leistungen",
  leistungProzessautomatisierung: "leistung-prozessautomatisierung",
  leistungBetreuung: "leistung-betreuung",
  kiAgenten: "agenten",
  ratgeber: "ratgeber",
  referenzen: "referenzen",
  ueberMich: "ueber-mich",
  faq: "faq",
  kontakt: "kontakt",
  footer: "footer",
  karte: "karte",
  vorlagen: "vorlagen",
  regensburg: "regensburg",
  prozessCheck: "prozess-check",
} as const;

/** The buttons' slugs, plus one per Bauplan page. */
export type CheckSrc = (typeof CHECK_SRC)[keyof typeof CHECK_SRC] | `bauplan-${string}`;

export function checkHref(src: CheckSrc): string {
  return `/prozess-check?src=${src}`;
}

// The Erstgespräch twin of checkHref: /kontakt reads ?src= on the client and
// writes it into the Cal booking notes, so a call booked from a subpage whose
// primary button is the Erstgespräch stays attributable (spec 2026-10-01 §5).
export function kontaktHref(src: CheckSrc): string {
  return `/kontakt?src=${src}`;
}

// Front door of the pages not reworked yet (Ajdin 2026-11-11): the primary CTA leads to /vorlagen.
// Vorlage, Gespräch and Fahrplan are all free; the Prozess-Check is one of the
// free tools there (spec docs/superpowers/specs/2026-11-11-leistungen-vorlagen-garantie-design.md §3.3).
export function vorlagenHref(src: CheckSrc): string {
  return `/vorlagen?src=${src}`;
}

/** Appends the visitor's ?src= to an internal page link so attribution survives one hop.
 *  Invalid slugs, files and external links are left as they are. */
export function withSrc(href: string, raw: string | null | undefined): string {
  const src = normalizeSource(raw);
  if (!src || !href.startsWith("/") || href.endsWith(".pdf")) return href;
  const [rest, anchor] = href.split("#");
  const [path, query = ""] = rest.split("?");
  const params = new URLSearchParams(query);
  params.set("src", src);
  return `${path}?${params.toString()}${anchor ? `#${anchor}` : ""}`;
}

export const VORLAGEN_CTA = {
  label: "Kostenlose Vorlagen ansehen",
  short: "Vorlagen",
} as const;

export const CHECK_CTA = {
  label: "Prozess-Check starten",
  short: "Prozess-Check",
  microcopy: "Kostenlos, ohne Login. Dein Ergebnis siehst du sofort.",
  // Label of the Erstgespräch button on /kontakt-first pages.
  directLabel: "Erstgespräch buchen",
  // The header button on a phone, beside the burger.
  directShort: "Erstgespräch",
} as const;

// The length is promised on /vorlagen, the Bauplan pages and the check itself, spelled from SCHRITTE there,
// so adding or removing a screen can never leave a stale number in public copy (UWG §5).
const NUMBER_WORDS = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];

export function schrittePhrase(n: number, satzanfang = false): string {
  const word = NUMBER_WORDS[n] ?? String(n);
  return `${satzanfang ? word[0].toUpperCase() + word.slice(1) : word} ${n === 1 ? "kurzer Schritt" : "kurze Schritte"}`;
}

