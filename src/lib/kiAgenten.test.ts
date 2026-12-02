import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { KI_AGENTEN, KI_AGENTEN_PATH } from "./kiAgenten";
import { findCopyIssues } from "./ratgeberCopy";

// Spec docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md (Ajdin 2026-12-01).
// Old and new cast names: none may appear until the lawyer has checked them.
const NAMEN = /\b(Hilario|Amabel|Rada|Mirna|Odmor|Nehira|Iskra|Edib|Henri|Hugo|Alma|Mila|Odin|Nora)\b/;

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
    expect(KI_AGENTEN.title).toBe("KI-Agenten");
    expect(KI_AGENTEN.line).toBe("Acht digitale Assistenten nehmen deinem Team die stressige Arbeit ab.");
    expect(KI_AGENTEN.line.length).toBeLessThanOrEqual(90);
    expect(KI_AGENTEN.src).toBe("agenten");
  });

  it("lists the eight in job order", () => {
    expect(liste.map((a) => a.id)).toEqual([
      "marketing", "vertrieb", "buchhaltung", "buero", "projektdoku", "kundenservice", "personal", "inhaber",
    ]);
    expect(liste.map((a) => a.job)).toEqual([
      "Marketing", "Vertrieb", "Buchhaltung", "Büro", "Projektdoku", "Kundenservice", "Personal", "Für dich",
    ]);
    for (const a of liste) expect(a.haken).toHaveLength(3);
    // Ajdin 2026-12-01: the cards carry no self-description sentence.
    for (const a of liste) expect(a).not.toHaveProperty("zitat");
    expect(liste.filter((a) => a.oberste).map((a) => a.id)).toEqual(["inhaber"]);
    const inhaber = liste[7];
    expect(inhaber.feld).toBe("honig");
    expect(inhaber.kicker).toBe("Dein digitaler Assistent");
    for (const a of liste.slice(0, 7)) expect(a.kicker).toBe("Digitale Assistenz");
  });

  it("alternates the card colours", () => {
    expect(liste.map((a) => a.feld)).toEqual([
      "tiefes-wasser", "gletscher", "vrelo-petrol", "sonnenlicht", "tiefes-wasser", "gletscher", "vrelo-petrol", "honig",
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

  it("names no robot and no HARMONIE", () => {
    const all = JSON.stringify(KI_AGENTEN);
    expect(all).not.toMatch(NAMEN);
    expect(all).not.toMatch(/harmonie/i);
  });

  it("holds no price and no client", () => {
    const all = JSON.stringify(KI_AGENTEN);
    expect(all).not.toMatch(/€|Euro|\d+\s?EUR/);
    expect(all).not.toMatch(/MDZ|Velp|Zilk|Schmid/);
  });

  it("uses the spec's copy", () => {
    expect(KI_AGENTEN.letztesWort.von).toBe("Dein Assistent · 6:12");
    expect(KI_AGENTEN.abschluss.heading).toBe("Fang mit einem an.");
    expect(KI_AGENTEN.ergebnisse.heading).toBe("Wenn alles ineinandergreift.");
    expect(KI_AGENTEN.assistenten.heading).toBe("Einer für jede Aufgabe.");
    expect(KI_AGENTEN.letztesWort.versprechen[1]).toContain("innerhalb der EU");
  });

  // Ajdin 2026-12-02: the OK promise always names what runs on its own (UWG §5).
  it("never promises the OK without saying what runs automatically", () => {
    const ok = strings(KI_AGENTEN).filter((t) => t.includes("Nichts geht ohne dein OK raus"));
    expect(ok).toHaveLength(2);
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
