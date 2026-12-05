import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { KI_AGENTEN, KI_AGENTEN_PATH } from "./kiAgenten";
import { findCopyIssues } from "./ratgeberCopy";

// Spec docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md (Ajdin 2026-12-01).
// The replaced cast names (trademark hits): never again. The current eight are shown (Ajdin 2026-12-02).
const NAMEN = /\b(Henri|Hugo|Alma|Mila|Odin|Nora)\b/;

const liste = KI_AGENTEN.assistenten.liste;

function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === "object") return Object.values(v).flatMap(strings);
  return [];
}

describe("KI-Agenten: the eight assistants", () => {
  it("keeps the menu fields", () => {
    expect(KI_AGENTEN_PATH).toBe("/leistungen/ki-agenten");
    expect(KI_AGENTEN.title).toBe("KI-Assistenten");
    expect(KI_AGENTEN.hero.eyebrow).toBe("KI-Assistenten");
    // Both words people search for; the address stays /ki-agenten.
    expect(KI_AGENTEN.metaTitle).toBe("KI-Assistenten und KI-Agenten für Betriebe");
    expect(KI_AGENTEN.line).toBe("Acht digitale Assistenten nehmen deinem Team die stressige Arbeit ab.");
    expect(KI_AGENTEN.line.length).toBeLessThanOrEqual(90);
    expect(KI_AGENTEN.src).toBe("agenten");
  });

  // Ajdin 2026-12-02: the names are shown; their initials spell the team's word, over the picture too.
  it("lists the eight so their initials spell HARMONIE", () => {
    expect(liste.map((a) => a.name)).toEqual(["Hilario", "Amabel", "Rada", "Mirna", "Odmor", "Nehira", "Iskra", "Edib"]);
    expect(liste.map((a) => a.name[0]).join("")).toBe(KI_AGENTEN.hero.wort);
    expect(KI_AGENTEN.hero.wort).toBe("HARMONIE");
    expect(KI_AGENTEN.hero.titel).toBe("Acht digitale Assistenten für mehr Harmonie bei der Arbeit.");
    for (const a of liste) expect(a.alt).toContain(a.name);
  });

  it("gives every assistant its job", () => {
    expect(liste.map((a) => a.id)).toEqual([
      "vertrieb", "personal", "buero", "kundenservice", "inhaber", "buchhaltung", "marketing", "projektdoku",
    ]);
    expect(liste.map((a) => a.job)).toEqual([
      "Vertrieb", "Personal", "Büro", "Kundenservice", "Für dich", "Buchhaltung", "Marketing", "Projektdoku",
    ]);
    for (const a of liste) expect(a.haken).toHaveLength(3);
    // Ajdin 2026-12-01: the cards carry no self-description sentence.
    for (const a of liste) expect(a).not.toHaveProperty("zitat");
    expect(liste.filter((a) => a.oberste).map((a) => a.id)).toEqual(["inhaber"]);
    const inhaber = liste[4];
    expect(inhaber.feld).toBe("honig");
  });

  it("alternates the card colours", () => {
    expect(liste.map((a) => a.feld)).toEqual([
      "tiefes-wasser", "gletscher", "vrelo-petrol", "sonnenlicht", "honig", "vrelo-petrol", "gletscher", "tiefes-wasser",
    ]);
    for (const a of liste) {
      const dunkel = a.feld === "tiefes-wasser" || a.feld === "vrelo-petrol";
      expect(a.bildFeld, a.id).toBe(dunkel ? "sonnenlicht" : "gletscher");
    }
  });

  it("points every picture at a file", () => {
    const bilder = [
      KI_AGENTEN.hero.bild,
      ...KI_AGENTEN.ergebnisse.karten.map((k) => k.bild),
      ...liste.map((a) => a.bild),
      KI_AGENTEN.abschluss.reihe,
    ];
    for (const b of bilder) {
      expect(b).toMatch(/^\/images\/assistenten\//);
      expect(existsSync(join(process.cwd(), "public", b)), b).toBe(true);
    }
  });

  // Review 2026-12-02: the eight looked like a finished product to buy.
  it("says they are built for his business, one at a time", () => {
    expect(KI_AGENTEN.hero.sub).toBe("Ich baue sie für deinen Betrieb. Du fängst mit einem an.");
  });

  it("uses none of the replaced names", () => {
    expect(JSON.stringify(KI_AGENTEN)).not.toMatch(NAMEN);
  });

  it("holds no price and no client", () => {
    const all = JSON.stringify(KI_AGENTEN);
    expect(all).not.toMatch(/€|Euro|\d+\s?EUR/);
    expect(all).not.toMatch(/MDZ|Velp|Zilk|Schmid/);
  });

  it("uses the spec's copy", () => {
    expect(KI_AGENTEN.letztesWort.von).toBe("Odmor · 6:12");
    expect(KI_AGENTEN.abschluss.heading).toBe("Fang mit einem an.");
    expect(KI_AGENTEN.ergebnisse.heading).toBe("Das ändert sich bei euch.");
    expect(KI_AGENTEN.assistenten.heading).toBe("Einer für jede Aufgabe.");
    expect(KI_AGENTEN.letztesWort.versprechen[1]).toContain("innerhalb der EU");
    expect(KI_AGENTEN.letztesWort.versprechen[1]).toContain("Alles Sensible");
  });

  // Ajdin 2026-12-02: the OK promise always names what runs on its own (UWG §5).
  it("never promises the OK without saying what runs automatically", () => {
    const ok = strings(KI_AGENTEN).filter((t) => t.includes("Nichts geht ohne dein OK raus"));
    expect(ok).toHaveLength(1);
    for (const t of ok) expect(t).toContain("Automatisch läuft nur, was du vorher freigegeben hast.");
  });

  // Ajdin 2026-12-02: robot scenes instead of generated people on the three outcome cards.
  it("shows an assistant on every outcome card", () => {
    for (const k of KI_AGENTEN.ergebnisse.karten) expect(k.alt, k.label).toMatch(/^Ein digitaler Assistent /);
  });

  it("passes the German copy guards", () => {
    for (const s of strings(KI_AGENTEN)) expect(findCopyIssues(s), s).toEqual([]);
  });
});
