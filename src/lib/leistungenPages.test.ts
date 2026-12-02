import { describe, it, expect } from "vitest";
import { BETREUUNG, LEISTUNGEN, PROZESS, getLeistung, leistungen } from "./leistungenPages";
import { KI_AGENTEN } from "./kiAgenten";
import { findCopyIssues } from "./ratgeberCopy";

// Ajdin 2026-12-02: „much simpler“, only KI-Assistenten, Prozessautomatisierung and Betreuung.
function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === "object") return Object.values(v).flatMap(strings);
  return [];
}
const alles = strings([LEISTUNGEN, PROZESS, BETREUUNG, leistungen]);
const text = alles.join("\n");
const woerter = (v: unknown) => strings(v).join(" ").split(/\s+/).length;

describe("the three Leistungen", () => {
  it("offers exactly three, the KI page under the name the homepage uses", () => {
    expect(leistungen.map((l) => [l.href, l.label])).toEqual([
      ["/leistungen/ki-agenten", "KI-Assistenten"],
      ["/leistungen/prozessautomatisierung", "Prozessautomatisierung"],
      ["/leistungen/betreuung", "Betreuung & Wartung"],
    ]);
    expect(KI_AGENTEN.title).toBe("KI-Assistenten");
  });

  it("no longer offers the small services", () => {
    expect(text).not.toMatch(/KI-Betriebssystem|KI-Server|Claude|Schulung|Prozess-Audit/);
  });

  it("looks a service up by slug", () => {
    expect(getLeistung("ki-agenten")?.label).toBe("KI-Assistenten");
    expect(getLeistung("ki-automatisierung")).toBeUndefined();
  });

  it("stays short", () => {
    expect(woerter(LEISTUNGEN.karten)).toBeLessThanOrEqual(90);
    // Ajdin 2026-12-02: four before/after cards were too much. One job, what then happens by itself.
    expect(PROZESS.auftrag.danach).toHaveLength(4);
    for (const d of PROZESS.auftrag.danach) expect(d.text.split(" ").length, d.text).toBeLessThanOrEqual(7);
  });

  // Review with Ajdin 2026-12-02: the pain in the owner's words, not the task.
  it("says what hurts today and who decides what goes out", () => {
    expect(PROZESS.auftrag.heute).toContain("abends");
    // Everything that reaches the customer waits for his OK.
    expect(PROZESS.auftrag.danach.filter((d) => "ok" in d).map((d) => d.text)).toEqual(["Sie geht an den Kunden.", "Zahlt er nicht, geht eine Erinnerung raus."]);
    expect(LEISTUNGEN.hero.sub).toContain("Nicht sicher, was passt?");
    expect(BETREUUNG.hero.sub).toMatch(/^Dein System läuft auch ohne\./);
  });

  // Minimum has no alarm, so Betreuung never promises that he has nothing left to do.
  it("promises only what every tier holds", () => {
    expect(text).not.toMatch(/um nichts kümmern/);
  });

  // „Einmal zahlen“ is only half the truth without the server (UWG §5); its cost is the one number allowed here.
  it("names the server cost beside the one payment", () => {
    expect(PROZESS.eigentum.text).toContain("rund 30 € im Monat");
  });

  // The Betreuung prices come from wartung.ts; no other price anywhere.
  it("names no price, no data centre city and no client without the family tie", () => {
    expect(text.replace("rund 30 €", "")).not.toMatch(/€|Euro|EUR/);
    expect(text).not.toMatch(/Frankfurt|Microsoft/);
    expect(text).not.toMatch(/MDZ/);
  });

  it("writes search titles Google shows in full", () => {
    for (const p of [LEISTUNGEN, PROZESS, BETREUUNG]) {
      expect(`${p.meta.title} - Vrelo`.length, p.meta.title).toBeLessThanOrEqual(60);
      expect(p.meta.description.length, p.meta.description).toBeLessThanOrEqual(170);
    }
    // The folded page's search term lives on in the main page's description.
    expect(LEISTUNGEN.meta.description).toContain("KI-Automatisierung");
  });

  it("says Betreuung is a choice and only for what I built", () => {
    expect(strings(BETREUUNG).join(" ")).toMatch(/Systeme, die ich gebaut habe/);
  });

  it("passes the German copy guards", () => {
    for (const s of alles) expect(findCopyIssues(s), s).toEqual([]);
    expect(text).not.toMatch(/, und /);
  });
});
