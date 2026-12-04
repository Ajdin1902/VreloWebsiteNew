import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { NEWSLETTER } from "./newsletterSeite";
import { findCopyIssues } from "./ratgeberCopy";

function strings(value: unknown, key = ""): string[] {
  if (key === "href" || key === "src") return [];
  if (typeof value === "string") return [value];
  return value && typeof value === "object" ? Object.entries(value).flatMap(([k, v]) => strings(v, k)) : [];
}

describe("Newsletter page copy", () => {
  it("passes the site's German copy guards", () => {
    for (const s of strings(NEWSLETTER)) expect(findCopyIssues(s), s).toEqual([]);
  });

  // The page says „So liest sich eine Ausgabe“, so the sample must be the text that was sent.
  it("shows the tip, the own use and the meme exactly as sent", () => {
    const ausgabe = readFileSync("content/newsletter/2026-10-29-was-heisst-merak.md", "utf8").replace(/ \(\[zur Studie\]\([^)]+\)\)/, "");
    const { titel, text, selbst, meme, studie } = NEWSLETTER.probe;
    for (const s of [titel, ...text, selbst.text, meme.src]) expect(ausgabe).toContain(s);
    expect(readFileSync("content/newsletter/2026-10-29-was-heisst-merak.md", "utf8")).toContain(studie.href);
  });
});
