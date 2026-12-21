// src/app/sitemap.test.ts
import { describe, it, expect } from "vitest";
import sitemap from "./sitemap";
import { siteUrl } from "@/lib/site";
import { getAllArticles } from "@/lib/ratgeber";
import { leistungen } from "@/lib/leistungenPages";

describe("sitemap", () => {
  it("includes the core live routes and excludes unbuilt ones", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${siteUrl}`);
    expect(urls).toContain(`${siteUrl}/leistungen`);
    expect(urls).toContain(`${siteUrl}/referenzen`);
    expect(urls).toContain(`${siteUrl}/ueber-mich`);
    expect(urls).toContain(`${siteUrl}/so-arbeite-ich`);
    expect(urls).toContain(`${siteUrl}/faq`);
    expect(urls).toContain(`${siteUrl}/ratgeber`);
    expect(urls).toContain(`${siteUrl}/leistungen/ki-agenten`);
    expect(urls).toContain(`${siteUrl}/automatisierung-regensburg`);
  });

  it("includes the new Kontakt + legal routes", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${siteUrl}/kontakt`);
    expect(urls).toContain(`${siteUrl}/impressum`);
    expect(urls).toContain(`${siteUrl}/datenschutz`);
  });

  it("includes /newsletter but not the transactional confirm route", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${siteUrl}/newsletter`);
    expect(urls).not.toContain(`${siteUrl}/newsletter/bestaetigt`);
  });

  it("lists the Vorlagen hub and its two public Bauplan pages", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of ["/vorlagen", "/vorlagen/agentur-bauplan", "/vorlagen/elektro-bauplan", "/vorlagen/shk-bauplan", "/vorlagen/gebaeudereinigung-bauplan", "/vorlagen/hausmeister-bauplan", "/vorlagen/dach-bauplan", "/vorlagen/schreiner-bauplan", "/vorlagen/maler-bauplan", "/vorlagen/fliesen-bauplan", "/vorlagen/galabau-bauplan", "/vorlagen/spedition-bauplan", "/vorlagen/kurier-bauplan", "/vorlagen/umzug-bauplan", "/vorlagen/architektur-bauplan", "/vorlagen/makler-bauplan", "/vorlagen/finanzmakler-bauplan"]) {
      expect(urls).toContain(`${siteUrl}${p}`);
    }
    expect(urls.some((u) => u.includes("/bauplan/"))).toBe(false);
  });

  it("lists every published article and never a draft", () => {
    const urls = sitemap().map((e) => e.url);
    const published = getAllArticles({ includeDrafts: false });
    const draftSlugs = getAllArticles({ includeDrafts: true })
      .filter((a) => !published.some((p) => p.slug === a.slug))
      .map((a) => a.slug);

    // Published articles appear with their canonical /ratgeber/<slug> URL.
    for (const a of published) {
      expect(urls).toContain(`${siteUrl}/ratgeber/${a.slug}`);
    }
    // Drafts (if any) are always excluded — the sitemap uses production semantics.
    for (const slug of draftSlugs) {
      expect(urls).not.toContain(`${siteUrl}/ratgeber/${slug}`);
    }
  });

  it("excludes the direct-link outreach pages", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).not.toContain(`${siteUrl}/makler`);
    expect(urls).not.toContain(`${siteUrl}/lead-check`);
    expect(urls).not.toContain(`${siteUrl}/demo`);
    expect(urls).not.toContain(`${siteUrl}/karte`);
    expect(urls).not.toContain(`${siteUrl}/karte/qr`);
  });
  it("lists the three Leistungen subpages and none of the folded ones", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.filter((u) => u.includes("/leistungen/"))).toEqual(leistungen.map((l) => `${siteUrl}${l.href}`));
  });
  it("lists the Claude-Gehirn gift page", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${siteUrl}/claude-gehirn`);
  });

  it("never lists the unlisted /bauplan page", () => {
    expect(sitemap().map((e) => e.url).some((u) => u.includes("/bauplan"))).toBe(false);
  });

  it("gives static routes no lastModified and articles their own date", () => {
    const entries = sitemap();
    const home = entries.find((e) => e.url === siteUrl)!;
    expect(home.lastModified).toBeUndefined();
    for (const a of getAllArticles({ includeDrafts: false })) {
      const e = entries.find((x) => x.url === `${siteUrl}/ratgeber/${a.slug}`)!;
      expect(e.lastModified).toEqual(new Date(a.date));
    }
  });
});
