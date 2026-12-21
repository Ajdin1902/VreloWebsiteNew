// src/lib/garantie.ts
//
// The 2-week guarantee: testing starts 2 weeks after onboarding, else the Anzahlung back (Ajdin 2026-12-18; first version 2026-11-11, spec
// docs/superpowers/specs/2026-11-11-leistungen-vorlagen-garantie-design.md §3.1).
// One source for the homepage card, the Leistungen pages and the FAQ, so the promise
// and its conditions can never drift apart (UWG §5). The Elektro offer and the
// Agentur-Paket keep their own guarantees.
const BEDINGUNGEN = [
  "Die zwei Wochen beginnen, sobald ich alle Zugänge habe. Warte ich auf etwas von dir, ruht die Frist",
  "Gilt für jeden Bau nach der kostenlosen Messung",
];

export const GARANTIE = {
  titel: "Erste Ergebnisse in 2 Wochen. Sonst Geld zurück.",
  text: "Zwei Wochen nach dem Onboarding kannst du dein System testen. Wenn nicht, bekommst du deine Anzahlung zurück.",
  faqFrage: "Wie funktioniert die Garantie?",
  // Link from the card to the conditions (final review 2026-11-11, UWG §5).
  faqLink: "So funktioniert die Garantie",
  // Ajdin 2026-12-21: every guarantee card links to the page; its #garantie section shows the conditions.
  seite: "/so-arbeite-ich#garantie",
  // Beside the 2-week promise: part (2) Nachbesserung with the payment timing (true for both payment models), part (3) Feinschliff
  // (HQ Pricing.md, Garantie in drei Teilen).
  teile: [
    { titel: "Den vollen Preis erst nach der Abnahme.", text: "Fehlt am Ende etwas, bessere ich nach, bis es passt. Erst dann zahlst du den Rest." },
    { titel: "14 Tage Feinschliff.", text: "Sonderfälle aus dem echten Betrieb ergänze ich in dieser Zeit kostenlos." },
  ],
  bedingungen: BEDINGUNGEN,
  // FAQ bullets (Ajdin 2026-11-12: every FAQ answer is a short list).
  faqAntwort: [
    // Five bullets at most (faq.test.ts), so the new parts share one line (2026-12-21).
    "Kannst du zwei Wochen nach dem Onboarding dein System noch nicht testen, bekommst du deine Anzahlung zurück",
    ...BEDINGUNGEN,
    "Am Ende prüfen wir jede Anforderung. Fehlt etwas, bessere ich nach, bis es passt",
    "Den vollen Preis zahlst du erst nach der Abnahme. Danach folgen 14 Tage Feinschliff, Sonderfälle ergänze ich kostenlos",
  ],
} as const;
