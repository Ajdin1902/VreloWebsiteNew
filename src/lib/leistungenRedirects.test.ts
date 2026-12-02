import { describe, it, expect } from "vitest";
import nextConfig from "../../next.config";
import { leistungen } from "./leistungenPages";

// 2026-12-02: three services instead of nine. Links already out (LinkedIn, mails, Google) land on the page that
// took over, in one hop, never a 404.
const want: Record<string, string> = {
  "/leistungen/prozess-audit": "/leistungen",
  "/leistungen/ki-beratung": "/leistungen",
  "/leistungen/ki-automatisierung": "/leistungen/ki-agenten",
  "/leistungen/ki-server": "/leistungen/ki-agenten",
  "/leistungen/claude": "/leistungen/ki-agenten",
  "/leistungen/ki-betriebssystem": "/leistungen/ki-agenten",
  "/leistungen/ki-schulung": "/leistungen/ki-agenten",
};

describe("folded Leistungen pages", () => {
  it("redirect permanently, once each, to a page that exists", async () => {
    const redirects = await nextConfig.redirects!();
    const live = ["/leistungen", ...leistungen.map((l) => l.href)];
    for (const [source, destination] of Object.entries(want)) {
      const hits = redirects.filter((r) => r.source === source);
      expect(hits, source).toHaveLength(1);
      expect(hits[0].destination).toBe(destination);
      expect(hits[0].permanent).toBe(true);
      expect(live).toContain(destination);
    }
    for (const r of redirects) expect(live, r.source).not.toContain(r.source);
  });
});
