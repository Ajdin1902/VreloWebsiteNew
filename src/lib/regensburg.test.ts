// src/lib/regensburg.test.ts
import { describe, it, expect } from "vitest";
import { REGENSBURG, REGENSBURG_PATH } from "./regensburg";
import { findCopyIssues } from "./ratgeberCopy";

// Every German string, skipping link targets.
function copyStrings(value: unknown, out: string[] = [], key = ""): string[] {
  if (key === "href") return out;
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) copyStrings(v, out, key);
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) copyStrings(v, out, k);
  return out;
}

describe("Regensburg page copy", () => {
  const strings = copyStrings(REGENSBURG);

  it("lives at /automatisierung-regensburg", () => {
    expect(REGENSBURG_PATH).toBe("/automatisierung-regensburg");
  });

  it("passes the site's German copy guards", () => {
    for (const s of strings) expect(findCopyIssues(s), s).toEqual([]);
  });

  it("fits Google's title and keeps the first line short", () => {
    expect(`${REGENSBURG.meta.title} - Vrelo`.length).toBeLessThanOrEqual(60);
    expect(REGENSBURG.hero.line.length).toBeLessThanOrEqual(90);
  });

  // Ajdin 2026-11-12: visits only in Regensburg. The page also speaks to the Oberpfalz,
  // so every visit promise has to name the city itself.
  it("promises a visit only together with Regensburg", () => {
    for (const s of strings)
      if (/vor Ort|zu dir in den Betrieb|besuche/.test(s)) expect(s, s).toContain("Regensburg");
  });

  it("names no price", () => {
    expect(strings.join(" ")).not.toMatch(/€|Euro/);
  });

  it("keeps the family tie on the references line (UWG §5)", () => {
    expect(REGENSBURG.referenzen.text).toContain("Betrieb meines Vaters");
  });

  it("links what I build", () => {
    expect(REGENSBURG.bauen.links.map((l) => l.href)).toEqual(["/leistungen/ki-agenten", "/leistungen/prozessautomatisierung"]);
  });
});
