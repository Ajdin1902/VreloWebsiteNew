import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { UEBER_MICH } from "./ueber-mich";
import { findCopyIssues } from "./ratgeberCopy";

function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === "object") return Object.values(v).flatMap(strings);
  return [];
}

const alles = strings(UEBER_MICH);

describe("Über mich copy", () => {
  it("stays short: under 310 words on the whole page (220 before the business side, Ajdin 2026-12-21)", () => {
    const text = alles.filter((s) => !s.startsWith("/")).join(" ");
    expect(text.split(/\s+/).length).toBeLessThan(310);
  });

  it("passes the copy guards and names neither the group nor a price", () => {
    for (const s of alles) expect(findCopyIssues(s), s).toEqual([]);
    expect(alles.join(" ")).not.toMatch(/BMW|€|Euro/);
  });

  it("has the clip it shows", () => {
    for (const f of ["quelle.mp4", "quelle.webm", "quelle-poster.jpg"]) {
      expect(existsSync(join(process.cwd(), "public/video", f)), f).toBe(true);
    }
  });
});
