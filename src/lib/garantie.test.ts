import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { GARANTIE } from "./garantie";
import { findCopyIssues } from "./ratgeberCopy";

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) sourceFiles(p, out);
    else if (/\.(ts|tsx)$/.test(e.name) && !/\.test\./.test(e.name)) out.push(p);
  }
  return out;
}

describe("GARANTIE", () => {
  it("holds the approved guarantee copy (Ajdin 2026-12-18)", () => {
    // The hero line left the site 2026-11-11 (Ajdin).
    expect(GARANTIE).not.toHaveProperty("hero");
    expect(GARANTIE.titel).toBe("Erste Ergebnisse in 2 Wochen. Sonst Geld zurück.");
    expect(GARANTIE.text).toBe(
      "Zwei Wochen nach dem Onboarding kannst du dein System testen. Wenn nicht, bekommst du deine Anzahlung zurück.",
    );
  });

  it("spells out all four conditions in the FAQ answer", () => {
    for (const s of ["testen", "Anzahlung zurück", "Messung", "Zugänge", "Warte ich", "bessere ich nach", "vollen Preis", "Feinschliff"]) expect(GARANTIE.faqAntwort.join(" ")).toContain(s);
  });

  // Ajdin 2026-12-21: every guarantee card links to the page, the page shows the conditions.
  it("points to the page and keeps the conditions in the FAQ answer", () => {
    expect(GARANTIE.seite).toBe("/so-arbeite-ich#garantie");
    for (const b of GARANTIE.bedingungen) expect(GARANTIE.faqAntwort).toContain(b);
    expect(GARANTIE.teile.map((t) => t.titel)).toEqual(["Den vollen Preis erst nach der Abnahme.", "14 Tage Feinschliff."]);
  });

  // Final review 2026-12-21: true for both payment models, and part (2) of the guarantee (Nachbesserung) on the page.
  it("names the Nachbesserung and fits both payment models", () => {
    expect(GARANTIE.teile[0].text).toContain("bessere ich nach");
    expect(GARANTIE.teile[0].text).not.toContain("zweite Hälfte");
    // The condition names the step the page shows (Messung), not the old audit name.
    expect(GARANTIE.bedingungen.join(" ")).not.toContain("Prozess-Audit");
  });

  it("passes the copy guards", () => {
    const strings = (v: unknown): string[] =>
      typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
    for (const s of strings(GARANTIE)) expect(findCopyIssues(s), s).toEqual([]);
  });

  // The hero promises 2 weeks; a leftover 14-day money-back line elsewhere would contradict it (UWG §5).
  it("leaves no 14-day money-back promise anywhere in src/", () => {
    const hits: string[] = [];
    for (const f of sourceFiles(path.join(process.cwd(), "src")))
      fs.readFileSync(f, "utf8").split(/\r?\n/).forEach((line, i) => {
        if (/14 Tagen?\b/.test(line) && /vollen Betrag|Geld zurück/.test(line)) hits.push(`${f}:${i + 1}`);
      });
    expect(hits).toEqual([]);
  });
});
