import { GARANTIE } from "@/lib/garantie";
import { wartungPreisPunkte } from "@/lib/wartung";

// Ajdin 2026-11-12: every answer is a short bullet list, only the concrete points.
export type FaqEntry = { question: string; answer: readonly string[] };
export type FaqGroup = { theme: string; entries: FaqEntry[] };

/** Stable `id` for a FAQ entry, so other pages can deep-link `/faq#<anchor>`. */
export function faqAnchor(question: string): string {
  return question
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function faqHref(question: string): string {
  return `/faq#${faqAnchor(question)}`;
}

export const FAQ_SEITE = {
  kicker: "Kosten · Ablauf · Sicherheit",
  titel: "Häufige Fragen.",
  abschluss: { heading: "Noch eine Frage?", lead: "Ruf an oder such dir einen Termin aus. 30 Minuten, kostenlos." },
};

// Twelve questions, the price first (Ajdin 2026-12-02, payment added 2026-12-18). The homepage shows four of them (HOME.fragen).
export const faqGroups: FaqGroup[] = [
  {
    theme: "Was kostet das?",
    entries: [
      {
        question: "Was kostet eine Automatisierung?",
        answer: [
          "Das hängt von deiner Aufgabe ab. Eine Zahl nenne ich dir erst, wenn ich sie kenne",
          "Der Preis liegt unter dem, was dich die Aufgabe heute in einem Jahr kostet",
          "Erstgespräch und Fahrplan sind kostenlos",
          "Danach bekommst du ein Angebot mit festem Preis",
        ],
      },
      {
        question: "Fallen laufende Kosten an?",
        answer: [
          "Server: rund 30 Euro im Monat, direkt beim Anbieter und auf deinen Namen",
          "KI, wenn dein System sie nutzt: meist 5 bis 10 Euro im Monat",
          "Braucht eines deiner Programme dafür einen teureren Tarif, klären wir das vorher",
          ...wartungPreisPunkte(),
        ],
      },
      // Ajdin 2026-12-21: two models, Festpreis or nach Ergebnis, no number.
      {
        question: "Wie wird bezahlt?",
        answer: [
          "Du wählst: Festpreis oder nach Ergebnis",
          "Festpreis: die Hälfte bei Auftrag, die Hälfte nach der Abnahme",
          "Nach Ergebnis: ein Teil bei Auftrag, die Höhe des Rests richtet sich nach dem Ergebnis, das wir nach dem Start zählen",
          "Kannst du zwei Wochen nach dem Onboarding noch nicht testen, bekommst du die Anzahlung zurück",
        ],
      },
      {
        question: GARANTIE.faqFrage,
        answer: GARANTIE.faqAntwort,
      },
      {
        question: "Gibt es eine Förderung?",
        answer: [
          "Digitalbonus Bayern: oft bis zur Hälfte der Kosten",
          "Für gewerbesteuerpflichtige Betriebe in Bayern mit weniger als 50 Mitarbeitern, nicht für Arztpraxen und freie Berufe",
          "Stell den Antrag vor dem Auftrag, auch vor einer mündlichen Zusage",
        ],
      },
    ],
  },
  {
    theme: "Wie läuft das ab?",
    entries: [
      {
        question: "Wie fange ich an?",
        answer: [
          "Im Erstgespräch erzählst du mir 30 Minuten, was jeden Tag liegen bleibt",
          "Ein bis zwei Werktage später bekommst du deinen Fahrplan. Er ist kostenlos und gehört dir",
          "Dann entscheidest du, ob und wann ich baue",
        ],
      },
      {
        question: "Wie lange dauert die Umsetzung?",
        answer: [
          "Erste Ergebnisse siehst du in den ersten zwei Wochen nach dem Onboarding",
          "Kleinere Abläufe stehen oft schon nach wenigen Tagen",
        ],
      },
      {
        question: "Muss ich meine bestehenden Tools wechseln?",
        answer: [
          "Meistens nicht: Ich verbinde die Programme, die du schon nutzt",
          "Löst ein anderes Programm dein Problem besser, sage ich es dir",
        ],
      },
      {
        question: "Müssen meine Mitarbeiter etwas Neues lernen?",
        answer: [
          "Kaum: Sie schauen drüber und geben mit einem Klick frei",
          "Ihr bekommt eine Einweisung und eine Anleitung",
        ],
      },
    ],
  },
  {
    theme: "Kann ich mich darauf verlassen?",
    entries: [
      {
        question: "Macht die KI etwas ohne mich?",
        answer: [
          "Nichts geht ohne dein OK raus",
          "Bei sensiblen Prozessen, wie Buchhaltung oder Kommunikation, wird dir ein Entwurf vorbereitet. Du bestätigst",
          "Automatisch läuft nur, was du vorher freigegeben hast",
        ],
      },
      {
        question: "Was passiert mit meinen Daten?",
        answer: [
          "Dein System läuft auf deinem eigenen Server bei Hetzner, in einem deutschen Rechenzentrum nach ISO 27001",
          "KI mit sensiblen Daten läuft innerhalb der EU, in deinem eigenen Konto",
          "Ich bekomme nur die Zugänge, die ich brauche. Du siehst in der Anleitung, was wohin fließt",
          "Vor dem Start unterschreibe ich einen Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO",
        ],
      },
      {
        question: "Was, wenn etwas nicht mehr funktioniert?",
        answer: [
          "In den ersten 14 Tagen beobachte ich dein System und justiere nach",
          "Mit Betreuung behebe ich Fehler in höchstens 3 Werktagen",
          "Ohne Betreuung läuft dein System weiter, nur ohne Updates und Anpassungen von mir",
          "Server, Konten, Daten und Anleitung gehören dir. Es läuft auch, wenn ich krank oder im Urlaub bin",
        ],
      },
    ],
  },
];
