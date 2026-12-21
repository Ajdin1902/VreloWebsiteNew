import { BAUPLAN_BASE } from "@/lib/bauplan";
import { leistungen } from "@/lib/leistungenPages";

export type NavLink = { href: string; label: string };
export type MenuItem = { href: string; label: string; kurz: string };
/** A dropdown in the top nav. With href the label links to a hub page; without it the label only opens the panel. */
export type NavMenuEntry = { label: string; id: string; href?: string; items: MenuItem[] };
export type NavEntry = NavLink | NavMenuEntry;

export function isMenu(e: NavEntry): e is NavMenuEntry {
  return "items" in e;
}

// Ajdin 2026-12-21: Vorlagen and Ratgeber moved into one menu with the new page.
export const gutZuWissenMenu: MenuItem[] = [
  { href: "/so-arbeite-ich", label: "So arbeite ich", kurz: "Ablauf, Garantie und Zahlung" },
  { href: "/vorlagen", label: "Vorlagen", kurz: "Kostenlose Baupläne" },
  { href: "/ratgeber", label: "Ratgeber", kurz: "Artikel zu KI im Betrieb" },
];

export const navEntries: NavEntry[] = [
  { label: "Leistungen", id: "leistungen", href: "/leistungen", items: leistungen },
  { href: "/referenzen", label: "Referenzen" },
  { href: "/ueber-mich", label: "Über mich" },
  { href: "/faq", label: "FAQ" },
  { label: "Gut zu wissen", id: "gut-zu-wissen", items: gutZuWissenMenu },
  { href: "/kontakt", label: "Kontakt" },
];

// The flat page list (footer, route checks): a menu counts as its hub page, or as its items when it has none.
export const navLinks: NavLink[] = navEntries.flatMap((e) =>
  !isMenu(e) ? [e] : e.href ? [{ href: e.href, label: e.label }] : e.items.map(({ href, label }) => ({ href, label })),
);

// Focus routes render without the site nav: single-purpose outreach pages where
// every nav link is an exit before the CTA. They get minimal chrome instead
// (logo + at most one CTA + legal links), rendered by ChromeGate from the root
// layout so <header>/<footer> stay siblings of <main> and keep their banner /
// contentinfo roles.
//
// /lead-check joined them after the 2026-08-08 Rams audit: it carried 19
// navigational exits and a second, competing email capture around a six-question
// task — on the page the Tier-A outreach actually links to. /demo is deliberately
// NOT a focus route: it is a sandbox people are meant to wander out of.
export const focusRoutes: string[] = ["/makler", "/lead-check", "/prozess-check"];
//
// /bauplan/<code> is a focus route by prefix: the slug is a secret code, so it
// cannot be listed exactly. The page is a gift and must carry no ask, while the
// normal header and footer carry the Prozess-Check CTA and the newsletter form.
// The bare /bauplan is not a page and stays a normal route.
export const focusPrefixes: string[] = [BAUPLAN_BASE + "/"];

// Bare routes: no site chrome at all — no header, no footer. The digital
// business card (/karte) and its QR display page (/karte/qr) are shown
// full-screen from a phone and handed to someone to look at or scan; any nav or
// footer around them is noise. The root layout still wraps children in <main>,
// so a bare page keeps its one required landmark. Impressum/Datenschutz stay
// reachable from a small link on the card itself, not from a site footer.
export const bareRoutes: string[] = ["/karte", "/karte/qr"];

export type FocusCta = { href: string; label: string; short: string };

// Per-route chrome config. A route with no CTA gets the logo alone — right for
// /lead-check, where the page itself is the call to action and a header button
// would just compete with the quiz.
export const focusChrome: Record<string, { cta?: FocusCta }> = {
  "/makler": {
    cta: { href: "#termin", label: "Erstgespräch vereinbaren", short: "Erstgespräch" },
  },
  "/lead-check": {},
  // Logo only: /prozess-check is a qualifier quiz like /lead-check — a header
  // CTA to /kontakt would be a pre-quiz exit that competes with the quiz, and
  // fitting visitors already land on the embedded scheduler at the end.
  "/prozess-check": {},
};

// A null pathname (no router context) falls back to "show the chrome" — the
// safe, normal case.
export function isFocusRoute(pathname: string | null): boolean {
  return (
    pathname !== null &&
    (focusRoutes.includes(pathname) || focusPrefixes.some((p) => pathname.startsWith(p)))
  );
}

// Exact-key lookup first; prefix routes (/bauplan/<code>) are logo-only; else none.
export function focusChromeFor(pathname: string): { cta?: FocusCta } {
  if (pathname in focusChrome) return focusChrome[pathname];
  return {};
}

export function isBareRoute(pathname: string | null): boolean {
  return pathname !== null && bareRoutes.includes(pathname);
}

// The Leistungen dropdown: the three services (Ajdin 2026-12-02).
export const leistungenMenu = leistungen;
