// src/lib/garantie.ts
//
// The 2-week guarantee: testing starts 2 weeks after onboarding, else the Anzahlung back (Ajdin 2026-12-18; first version 2026-11-11, spec
// docs/superpowers/specs/2026-11-11-leistungen-vorlagen-garantie-design.md §3.1).
// One source for the homepage card, the Leistungen pages and the FAQ, so the promise
// and its conditions can never drift apart (UWG §5). The Elektro offer and the
// Agentur-Paket keep their own guarantees.
export const GARANTIE = {
  titel: "Erste Ergebnisse in 2 Wochen. Sonst Geld zurück.",
  text: "Zwei Wochen nach dem Onboarding kannst du dein System testen. Wenn nicht, bekommst du deine Anzahlung zurück.",
  faqFrage: "Wie funktioniert die Garantie?",
  // Link from the card to the conditions (final review 2026-11-11, UWG §5).
  faqLink: "So funktioniert die Garantie",
  // FAQ bullets (Ajdin 2026-11-12: every FAQ answer is a short list).
  faqAntwort: [
    "Zwei Wochen nach dem Onboarding kannst du dein System testen",
    "Kannst du dann noch nicht testen, bekommst du deine Anzahlung zurück",
    "Die zwei Wochen beginnen, sobald ich alle Zugänge habe. Warte ich auf etwas von dir, ruht die Frist",
    "Gilt für jeden Bau nach dem kostenlosen Prozess-Audit, also nach Erstgespräch und Fahrplan",
    "Am Ende prüfen wir jede Anforderung. Fehlt etwas, bessere ich nach, bis es passt. Plan dafür genug Zeit mit mir ein",
  ],
} as const;
