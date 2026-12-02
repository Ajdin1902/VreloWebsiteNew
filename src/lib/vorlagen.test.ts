import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { VORLAGEN, vorlageBauplaene } from "./vorlagen";
import { findCopyIssues } from "./ratgeberCopy";
import { questionCountPhrase } from "./prozessCheckCta";
import { QUESTION_COUNT } from "./prozessCheck";

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) strings(v, out);
  else if (value && typeof value === "object") for (const v of Object.values(value)) strings(v, out);
  return out;
}

// Ajdin 2026-12-02: he picks his trade, nothing else to understand first.
describe("vorlagen copy", () => {
  const all = strings([VORLAGEN, vorlageBauplaene]);

  it("passes the site copy guard (quotes, dashes, comma before und)", () => {
    expect(all.flatMap((s) => findCopyIssues(s).map((i) => ({ s, i })))).toEqual([]);
  });

  it("names no price and no longer offers the KI-Betriebssystem", () => {
    expect(all.filter((s) => /€|\bEUR\b|\d\s*(Euro|netto)\b|KI-Betriebssystem/i.test(s))).toEqual([]);
  });

  it("has one tile for every Bauplan page, with the trade only", () => {
    expect(VORLAGEN.betriebe.map((b) => b.slug).sort()).toEqual(Object.keys(vorlageBauplaene).sort());
    expect(VORLAGEN.betriebe[0]).toEqual({ slug: "shk-bauplan", name: "Heizung und Sanitär" });
    for (const b of VORLAGEN.betriebe) {
      expect(b.name).not.toMatch(/Bauplan/);
      expect(b.name.length, b.name).toBeLessThanOrEqual(26);
    }
  });

  it("says the plan is free and comes by e-mail before he clicks", () => {
    expect(VORLAGEN.hero.sub).toContain("kostenlos");
    expect(VORLAGEN.hero.sub).toContain("per E-Mail");
  });

  // Ajdin 2026-12-02: for everyone, and it says that he gets his own plan.
  it("offers the Prozess-Check with its real length and what comes out of it", () => {
    for (const { text } of [VORLAGEN.check, VORLAGEN.checkBauplan]) {
      expect(text).toContain("fünf Minuten");
      expect(text).toContain(questionCountPhrase(QUESTION_COUNT));
      expect(text).toContain("deinen eigenen Plan");
    }
    expect(VORLAGEN.check.link.href).toBe("/prozess-check?src=vorlagen");
  });

  // Anthropic merged Cowork into the Claude app (2026-09-16).
  it("says Claude-App, not Cowork", () => {
    expect(VORLAGEN.claude.text).toContain("Claude-App");
    expect(JSON.stringify(VORLAGEN)).not.toMatch(/Cowork/);
  });

  // The card is gone, links already out to the PDF still work.
  it("keeps the old Haus PDF online", () => {
    expect(existsSync(join(process.cwd(), "public/vorlagen/vrelo-ki-betriebssystem.pdf"))).toBe(true);
  });
});
