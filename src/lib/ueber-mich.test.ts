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
  it("stays short: under 220 words on the whole page", () => {
    const text = alles.filter((s) => !s.startsWith("/")).join(" ");
    expect(text.split(/\s+/).length).toBeLessThan(220);
  });

  it("passes the copy guards and names neither the group nor a price", () => {
    for (const s of alles) expect(findCopyIssues(s), s).toEqual([]);
    expect(alles.join(" ")).not.toMatch(/BMW|€|Euro/);
  });

  // The father's business is shown as that, never as a stranger's praise (UWG §5).
  it("calls the father's business by the family tie", () => {
    expect(UEBER_MICH.heute.titel).toContain("meines Vaters");
  });

  it("has every clip it shows", () => {
    for (const k of UEBER_MICH.name) {
      for (const f of [`${k.clip}.mp4`, `${k.clip}.webm`, `${k.clip}-poster.jpg`]) {
        expect(existsSync(join(process.cwd(), "public/video", f)), f).toBe(true);
      }
    }
  });
});
