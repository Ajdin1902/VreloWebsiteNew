import { GARANTIE } from "./garantie";
import { wartungPreisPunkte } from "./wartung";
import { describe, it, expect } from "vitest";
import { faqGroups } from "./faq";
import { findCopyIssues } from "./ratgeberCopy";

const all = faqGroups.flatMap((g) => g.entries);
const entry = (q: string) => all.find((e) => e.question === q);

describe("faq data", () => {
  // Ajdin 2026-12-02: the price first; payment added 2026-12-18.
  it("asks what an owner asks, in his order", () => {
    expect(faqGroups.map((g) => [g.theme, ...g.entries.map((e) => e.question)])).toEqual([
      ["Was kostet das?", "Was kostet eine Automatisierung?", "Fallen laufende Kosten an?", "Wie wird bezahlt?", GARANTIE.faqFrage, "Gibt es eine Förderung?"],
      ["Wie läuft das ab?", "Wie fange ich an?", "Wie lange dauert die Umsetzung?", "Muss ich meine bestehenden Tools wechseln?", "Müssen meine Mitarbeiter etwas Neues lernen?"],
      ["Kann ich mich darauf verlassen?", "Macht die KI etwas ohne mich?", "Was passiert mit meinen Daten?", "Was, wenn etwas nicht mehr funktioniert?"],
    ]);
  });

  // Ajdin 2026-11-12: every answer is a short bullet list, concrete, no decoration.
  it("answers every question with two to five short bullets", () => {
    for (const e of all) {
      expect(e.answer.length, e.question).toBeGreaterThanOrEqual(2);
      expect(e.answer.length, e.question).toBeLessThanOrEqual(5);
      for (const b of e.answer) {
        expect(b.length, b).toBeLessThanOrEqual(125);
        expect(b, "no full stop, the JSON-LD adds it").not.toMatch(/\.$/);
        expect(findCopyIssues(b), b).toEqual([]);
      }
    }
  });

  it("explains the 2-week guarantee with its conditions (2026-11-11)", () => {
    expect(entry(GARANTIE.faqFrage)?.answer).toEqual(GARANTIE.faqAntwort);
  });

  it("names the running costs and the Wartung tiers from the one source", () => {
    const kosten = entry("Fallen laufende Kosten an?")!.answer;
    expect(kosten[0]).toBe("Server: rund 30 Euro im Monat, direkt beim Anbieter und auf deinen Namen");
    for (const p of wartungPreisPunkte()) expect(kosten).toContain(p);
    expect(kosten.join(" ")).not.toMatch(/219|420|1\.019|nach Absprache|9\.?900/);
  });

  it("promises first results within the first two weeks", () => {
    expect(entry("Wie lange dauert die Umsetzung?")!.answer[0]).toBe(
      "Erste Ergebnisse siehst du in den ersten zwei Wochen nach dem Onboarding",
    );
  });

  // No Vrelo price on the public site (root CLAUDE.md hard rule); the price comes in the Angebot.
  it("names no price in the cost answer", () => {
    const a = entry("Was kostet eine Automatisierung?")!.answer.join(" ");
    expect(a).not.toMatch(/\d[\d.]* ?(Euro|€)/);
    expect(a).toContain("Angebot mit festem Preis");
  });

  // Every button books the Erstgespräch since 2026-12-02, so the first step is the talk, not the Vorlagen.
  it("starts with the talk, then the free Fahrplan, then his decision", () => {
    const a = entry("Wie fange ich an?")!.answer;
    expect(a).toHaveLength(3);
    expect(a[0]).toContain("Erstgespräch");
    expect(a[1]).toMatch(/Fahrplan.*kostenlos/);
    expect(a[2]).toContain("entscheidest du");
  });

  it("says that nothing leaves without his OK and that sensitive work comes as a draft", () => {
    const a = entry("Macht die KI etwas ohne mich?")!.answer.join(" ");
    expect(a).toContain("Nichts geht ohne dein OK raus");
    expect(a).toContain("Entwurf vorbereitet. Du bestätigst");
    expect(a).not.toContain("Fehler");
  });

  // Ajdin 2026-12-21: two models, Festpreis or nach Ergebnis, no number.
  it("names both payment models and the 2-week refund, no number", () => {
    const a = entry("Wie wird bezahlt?")!.answer.join(" ");
    for (const s of ["Festpreis", "nach Ergebnis", "Hälfte", "nach der Abnahme", "zwei Wochen", "zurück", "Setup-Gebühr", "Guthaben"]) expect(a).toContain(s);
    expect(a).not.toMatch(/\d[\d.]* ?(Euro|€)|%|Prozent/);
  });

  // Was "Was passiert nach dem Projekt?" and "Was ist, wenn du mal nicht erreichbar bist?".
  it("covers the time after the project in one answer, with and without Betreuung", () => {
    const a = entry("Was, wenn etwas nicht mehr funktioniert?")!.answer.join(" ");
    for (const s of ["14 Tage", "Mit Betreuung", "Ohne Betreuung", "gehören dir", "krank"]) expect(a).toContain(s);
    expect(a).not.toMatch(/zurück|sicher weiter/);
  });
});

// Ajdin 2026-11-12: AVV in the FAQ; every build on the client's own server.
describe("data protection answer", () => {
  const a = entry("Was passiert mit meinen Daten?")!.answer.join(" ");

  it("holds the AVV, which had its own question before", () => {
    expect(a).toMatch(/Vertrag zur Auftragsverarbeitung.*Art\. 28 DSGVO/);
  });

  it("says innerhalb der EU for the KI and names no KI vendor", () => {
    expect(a).toContain("innerhalb der EU");
    expect(a).not.toMatch(/Claude|Anthropic|Amazon|Google|Telegram/);
  });

  it("never offers a cloud account instead of the client's own server", () => {
    expect(JSON.stringify(faqGroups)).not.toMatch(/Cloud-Lösung|n8n Cloud/);
  });
});
