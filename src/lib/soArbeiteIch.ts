import { GARANTIE } from "@/lib/garantie";

// /so-arbeite-ich: how I work, short (Ajdin 2026-12-21: headlines carry the page, little text).
// Facts from HQ Pricing.md „Gültige Konditionen“ and mission.md; spec
// docs/superpowers/specs/2026-12-21-gut-zu-wissen-so-arbeite-ich-design.md. No price, no 20 %.
export const SO_ARBEITE_ICH = {
  kopf: {
    titel: "So arbeite ich",
    sub: "Vom ersten Gespräch bis zur Betreuung: was du bekommst und wann du zahlst.",
    // Ajdin 2026-12-21: a picture on the right; the Fahrplan example shows what he gets.
    bild: { src: "/images/vorab-fahrplan-beispiel.webp", alt: "Beispiel eines Vorab-Fahrplans für einen Elektrobetrieb", width: 1200, height: 1420 },
  },
  weg: {
    titel: "Der Weg",
    sub: "Acht Schritte. Bei jedem weißt du, wo wir stehen.",
    // Ajdin 2026-12-21: the first four steps carry the badge, so their texts no longer say it.
    marke: "Kostenlos",
    schritte: [
      { titel: "Erstgespräch", text: "30 Minuten.", kostenlos: true },
      { titel: "Messung", text: "Wir zählen nach, was die Aufgabe dich heute kostet.", kostenlos: true },
      { titel: "Fahrplan", text: "Er gehört dir, auch ohne mich.", kostenlos: true },
      { titel: "Angebot", text: "Alles, was das System können muss, steht drin.", kostenlos: true },
      { titel: "Bau", text: "Auf deinem eigenen Server." },
      { titel: "Test", text: "Nach zwei Wochen testest du mit echten Fällen." },
      { titel: "Abnahme", text: "Wir prüfen jede Anforderung gemeinsam." },
      { titel: "Feinschliff", text: "14 Tage, in denen ich mitteste und nachschärfe." },
    ],
  },
  garantie: {
    titel: "Dein Risiko trage ich.",
    karten: [{ titel: GARANTIE.titel, text: GARANTIE.text }, ...GARANTIE.teile],
    faqLink: "Alle Fragen zur Garantie",
  },
  zahlung: {
    titel: "Du entscheidest, wie du zahlst.",
    modelle: [
      { titel: "Festpreis", text: "Die Hälfte bei Auftrag, die Hälfte nach der Abnahme." },
      { titel: "Nach Ergebnis", text: "Setup-Gebühr bei Auftrag. Sie gilt als Guthaben für deine ersten Ergebnisse." },
    ],
  },
  bonus: {
    titel: "Bonus.",
    sub: "Das kriegst du gratis dazu.",
    marke: "Gratis",
    // Keeps the promise true for builds without customer contacts (UWG § 5).
    hinweis: "Bei jedem Bau, zu dem es passt.",
    punkte: [
      { titel: "Bewertungen anfragen", text: "Dein System bittet zufriedene Kunden um eine Google-Bewertung, wenn sie vorher zugestimmt haben." },
      { titel: "Willkommensmail", text: "Neue Kunden bekommen eine Begrüßung in deinem Namen." },
      { titel: "Status-Updates", text: "Deine Kunden wissen, wo ihr Auftrag steht, ohne anzurufen." },
    ],
    bild: { src: "/images/assistenten/fuer-kunden.webp", alt: "Ein freundlicher Roboter winkt in einem hellen Büro", width: 900, height: 675 },
  },
  person: {
    titel: "Du sprichst nur mit mir.",
    sub: "Von der Beratung bis zur Betreuung.",
    punkte: [
      "Über drei Jahre habe ich Prozesse in der Logistik eines internationalen Automobilkonzerns automatisiert.",
      "Mein Leben lang arbeite ich in einem kleinen Betrieb mit.",
    ],
  },
  eigentum: {
    titel: "Alles gehört dir.",
    punkte: [
      "Dein Server, deine Konten. Hörst du mit mir auf, läuft es weiter.",
      "Sensible Daten verarbeitet die KI innerhalb der EU, in deinem eigenen Konto.",
    ],
    bild: { src: "/images/was-ich-baue.webp", alt: "", width: 928, height: 1152 },
  },
  // Ajdin 2026-12-21: its own short section, picture left (never „keine monatlichen Kosten“).
  abo: {
    titel: "Den Bau zahlst du einmal, kein Abo.",
    sub: "Server und KI zahlst du direkt beim Anbieter.",
    bild: { src: "/images/assistenten/buchhaltung.webp", alt: "Ein Roboter mit einem Kassenbon in der Hand", width: 576, height: 900 },
  },
  betreuung: {
    titel: "Betreuung, wenn du willst.",
    sub: "Vier Stufen. Ohne Betreuung läuft dein System weiter, nur ohne Updates.",
    link: { href: "/leistungen/betreuung", text: "Zur Betreuung" },
    bild: { src: "/images/assistenten/fuer-team.webp", alt: "Ein Roboter prüft Unterlagen mit einer Lupe", width: 900, height: 675 },
  },
} as const;
