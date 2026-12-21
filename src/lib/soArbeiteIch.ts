import { GARANTIE } from "@/lib/garantie";

// /so-arbeite-ich: how I work, short (Ajdin 2026-12-21: headlines carry the page, little text).
// Facts from HQ Pricing.md „Gültige Konditionen“ and mission.md; spec
// docs/superpowers/specs/2026-12-21-gut-zu-wissen-so-arbeite-ich-design.md. No price, no 20 %.
export const SO_ARBEITE_ICH = {
  kopf: {
    titel: "So arbeite ich",
    sub: "Vom ersten Gespräch bis zur Betreuung: was du bekommst und wann du zahlst.",
  },
  weg: {
    titel: "Der Weg",
    sub: "Acht Schritte. Bei jedem weißt du, wo wir stehen.",
    schritte: [
      { titel: "Erstgespräch", text: "30 Minuten, kostenlos." },
      { titel: "Messung", text: "Wir zählen nach, was die Aufgabe dich heute kostet." },
      { titel: "Fahrplan", text: "Kostenlos. Er gehört dir, auch ohne mich." },
      { titel: "Angebot", text: "Alles, was das System können muss, steht drin." },
      { titel: "Bau", text: "Auf deinem eigenen Server." },
      { titel: "Test", text: "Nach zwei Wochen testest du mit echten Fällen." },
      { titel: "Abnahme", text: "Wir prüfen jede Anforderung gemeinsam." },
      { titel: "Feinschliff", text: "14 Tage, in denen ich mitteste und nachschärfe." },
    ],
    bildBeiSchritt: "Fahrplan",
    bild: { src: "/images/vorab-fahrplan-beispiel.webp", alt: "Beispiel eines Vorab-Fahrplans für einen Elektrobetrieb", width: 1200, height: 1420 },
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
      { titel: "Nach Ergebnis", text: "Die Hälfte bei Auftrag, den Rest nach dem Ergebnis, das wir nach dem Start gemeinsam zählen." },
    ],
  },
  bonus: {
    titel: "Immer dabei, wo es passt.",
    sub: "Für deine Kunden, ohne Aufpreis.",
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
      "Die Seite des Inhabers kenne ich aus dem Betrieb meines Vaters.",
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
  betreuung: {
    titel: "Betreuung, wenn du willst.",
    sub: "Vier Stufen. Ohne Betreuung läuft dein System weiter, nur ohne Updates.",
    link: { href: "/leistungen/betreuung", text: "Zur Betreuung" },
  },
} as const;
