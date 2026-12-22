import { describe, it, expect } from "vitest";
import {
  wartungTiers,
  wartungZeilen,
  WARTUNG_FEHLERZEIT,
  WARTUNG_HINWEIS,
  WARTUNG_TITEL,
  WARTUNG_KUENDIGUNG,
  wartungPreisPunkte,
} from "./wartung";
import { findCopyIssues } from "./ratgeberCopy";

const txt = (items: string[]) => items.join(" ");

describe("wartung tiers (Ajdin 2026-11-11, three tiers since 2026-12-22)", () => {
  it("has three tiers with the agreed names and prices, Partner without a price", () => {
    expect(wartungTiers.map((t) => [t.id, t.name, t.preisNetto])).toEqual([
      ["minimum", "Minimum", 349],
      ["standard", "Standard", 945],
      ["partner", "Partner", undefined],
    ]);
    expect(wartungTiers[2].grenze).toBe("Für höchstens zwei Betriebe");
  });

  // Ajdin 2026-11-11: a second line under each name says how close I work with them.
  it("gives every tier its own line about our time together, Partner as part of the team", () => {
    expect(wartungTiers[0].motto).toBe("Ich passe im Hintergrund auf");
    expect(wartungTiers[2].motto).toBe("Ich bin Teil von deinem Team");
    for (const t of wartungTiers) expect(t.motto.trim(), t.id).not.toBe("");
    expect(new Set(wartungTiers.map((t) => t.motto)).size).toBe(3);
  });

  it("fills each of the four rows Ajdin kept for every tier (2026-12-22)", () => {
    expect(wartungZeilen.map((z) => z.id)).toEqual(["verbessern", "zeit", "laeuft", "ergebnis"]);
    for (const t of wartungTiers)
      for (const z of wartungZeilen) {
        expect(t.zeilen[z.id].length, `${t.id}.${z.id}`).toBeGreaterThan(0);
        for (const item of t.zeilen[z.id]) expect(item.trim(), `${t.id}.${z.id}`).not.toBe("");
      }
  });

  // Ajdin 2026-11-11: several lines become bullets, short and concise.
  it("writes each cell as short bullets, one fragment each", () => {
    for (const t of wartungTiers)
      for (const z of wartungZeilen)
        for (const item of t.zeilen[z.id]) {
          expect(item, `${t.id}.${z.id}`).not.toMatch(/\.$/);
          expect(item, `${t.id}.${z.id}`).not.toMatch(/\. /);
          expect(item.length, `${t.id}.${z.id}: ${item}`).toBeLessThanOrEqual(90);
        }
  });

  // Ajdin 2026-11-11: the last row tells which tier to pick.
  it("ends on an Ergebnis row that says which tier fits whom", () => {
    expect(wartungZeilen.at(-1)).toEqual({ id: "ergebnis", label: "Ergebnis" });
    expect(wartungTiers.map((t) => t.zeilen.ergebnis[0])).toEqual([
      "Es läuft und ich passe auf",
      "Es kann jedes Quartal mehr",
      "Wir automatisieren deinen Betrieb",
    ]);
    for (const t of wartungTiers) expect(t.zeilen.ergebnis[1], t.id).toMatch(/^Richtig, wenn /);
    expect(wartungTiers[0].zeilen.ergebnis[1]).toBe("Richtig, wenn dein System zuverlässig laufen soll");
  });

  it("builds each tier on the one below", () => {
    const [m, s, p] = wartungTiers;
    expect(m.zeilen.laeuft).toEqual([
      "Updates für Server und Programme",
      "Dein Server bleibt auf deinem Konto",
      "Überwachung mit echtem Alarm",
      "Backup geprüft",
      "Doku bei jeder Reparatur",
    ]);
    // Ajdin 2026-11-16: KI upkeep starts at Standard.
    expect(s.zeilen.laeuft).toEqual([
      "Alles aus Minimum",
      "KI-Modelle und Prompts aktuell, wenn dein System KI nutzt",
      "Jedes Quartal ein Backup-Test",
      "Höhere Priorität",
    ]);
    expect(p.zeilen.laeuft).toEqual(["Alles aus Standard", "Höchste Priorität"]);
    // Ajdin 2026-12-22: the tiers differ by improvement and new capabilities.
    expect(m.zeilen.verbessern).toEqual(["Dein System bleibt, wie es ist"]);
    expect(txt(s.zeilen.verbessern)).toMatch(/Jedes Quartal eine neue Fähigkeit, etwa/);
    expect(txt(p.zeilen.verbessern)).toMatch(/Jeden Monat ein fester Bautag/);
    expect(JSON.stringify(wartungTiers)).not.toMatch(/Basis|Antwort in 2 Stunden|90 Minuten/);
  });

  // Ajdin 2026-11-11: three months minimum, then monthly. 2026-11-12: cancelling stops updates.
  it("says Ab dem 3. Monat monatlich kündbar and that updates stop after cancelling", () => {
    expect(WARTUNG_KUENDIGUNG).toBe("Ab dem 3. Monat monatlich kündbar.");
    expect(WARTUNG_HINWEIS).toBe(
      "Ab dem 3. Monat monatlich kündbar. Kündigst du, läuft dein System weiter, nur ohne Updates und Anpassungen von mir.",
    );
    for (const s of [WARTUNG_HINWEIS, ...wartungPreisPunkte(), JSON.stringify(wartungTiers)]) {
      expect(s).not.toMatch(/(?<!dem 3\. Monat )monatlich kündbar/i);
      expect(s).not.toMatch(/sicher weiter/);
    }
  });

  it("puts calls every 4 weeks in Minimum and every 2 weeks in Standard", () => {
    expect(txt(wartungTiers[0].zeilen.zeit)).toMatch(/4 Wochen/);
    expect(txt(wartungTiers[1].zeilen.zeit)).toMatch(/2 Wochen/);
  });

  // The cards on /leistungen/betreuung: short; fix times (Werktage, Ajdin 2026-12-02) stand only here.
  it("sums each tier up in four points", () => {
    for (const t of wartungTiers) {
      expect(t.kurz, t.id).toHaveLength(4);
      for (const p of t.kurz) expect(p.length, p).toBeLessThanOrEqual(48);
    }
    expect(wartungTiers.map((t) => t.kurz.find((p) => p.startsWith("Fehler")))).toEqual([
      "Fehler in 2 Werktagen behoben", "Fehler in 1 Werktag behoben", "Fehler in 12 Stunden behoben",
    ]);
    for (const [i, name] of [[1, "Minimum"], [2, "Standard"]] as const) expect(wartungTiers[i].kurz[0]).toBe(`Alles aus ${name}`);
    expect(WARTUNG_FEHLERZEIT).toBe("Fehler behebe ich Montag bis Freitag, 7 bis 17 Uhr.");
  });

  it("passes the copy guards", () => {
    expect(WARTUNG_TITEL).toBe("Drei Stufen. Du wählst, wie viel du brauchst.");
    for (const t of wartungTiers)
      for (const s of [t.name, t.motto, t.grenze ?? "", ...t.kurz, ...Object.values(t.zeilen).flat()]) expect(findCopyIssues(s), s).toEqual([]);
    for (const s of [WARTUNG_TITEL, WARTUNG_HINWEIS, WARTUNG_FEHLERZEIT, ...wartungZeilen.map((z) => z.label)]) expect(findCopyIssues(s), s).toEqual([]);
  });

  // Never Vrelo hosting: the server stays the client's (n8n licence, ownership promise).
  it("never says the server is hosted by me", () => {
    expect(JSON.stringify(wartungTiers)).not.toMatch(/Hosting|bei mir gehostet/i);
  });

  it("builds the FAQ price bullets from the tiers, Partner without a number", () => {
    expect(wartungPreisPunkte()).toEqual([
      "Betreuung, wenn du willst: Minimum 349 oder Standard 945 Euro im Monat, netto",
      "Ab dem 3. Monat monatlich kündbar",
    ]);
    expect(wartungPreisPunkte().join(" ")).not.toMatch(/9\.?900|undefined|NaN/);
  });
});
