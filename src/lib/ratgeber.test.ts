import { describe, it, expect } from "vitest";
import {
  readingMinutes,
  formatDate,
  parseArticle,
  selectArticles,
  weiterlesen,
  getAllArticles,
  getArticleBySlug,
  type Article,
} from "./ratgeber";

const sampleMdx = `---
title: "Beispielartikel"
description: "Eine kurze Beschreibung."
date: "2026-05-20"
tags: ["Zeit", "Praxis"]
cover: "/images/ratgeber-zeit.webp"
coverAlt: "Ruhiges Wasser im Abendlicht."
draft: true
---

Erster Absatz mit ein paar Wörtern.
`;

describe("readingMinutes", () => {
  it("rounds words / 200 up to at least 1", () => {
    expect(readingMinutes("eins zwei drei")).toBe(1);
    expect(readingMinutes(Array(400).fill("wort").join(" "))).toBe(2);
  });
});

describe("formatDate", () => {
  it("formats an ISO date as a German long date (UTC-stable)", () => {
    expect(formatDate("2026-05-28")).toBe("28. Mai 2026");
  });
});

describe("parseArticle", () => {
  it("parses frontmatter, derives slug from filename, computes reading time", () => {
    const a = parseArticle("beispielartikel.mdx", sampleMdx);
    expect(a.slug).toBe("beispielartikel");
    expect(a.title).toBe("Beispielartikel");
    expect(a.description).toBe("Eine kurze Beschreibung.");
    expect(a.date).toBe("2026-05-20");
    expect(a.tags).toEqual(["Zeit", "Praxis"]);
    expect(a.draft).toBe(true);
    expect(a.readingMinutes).toBeGreaterThanOrEqual(1);
    expect(a.body).toContain("Erster Absatz");
    expect(a.body).not.toContain("title:");
    expect(a.cover).toBe("/images/ratgeber-zeit.webp");
    expect(a.coverAlt).toBe("Ruhiges Wasser im Abendlicht.");
  });

  it("defaults draft to false and tags to [] when absent", () => {
    const a = parseArticle(
      "x.mdx",
      `---\ntitle: "T"\ndescription: "D"\ndate: "2026-01-01"\ncover: "/images/ratgeber-system.webp"\ncoverAlt: "Wasser."\n---\nBody`,
    );
    expect(a.draft).toBe(false);
    expect(a.tags).toEqual([]);
  });

  it("throws when cover is missing", () => {
    expect(() =>
      parseArticle("x.mdx", `---\ntitle: "T"\ndescription: "D"\ndate: "2026-01-01"\ncoverAlt: "Wasser."\n---\nBody`),
    ).toThrow(/cover/);
  });

  it("throws when coverAlt is missing", () => {
    expect(() =>
      parseArticle("x.mdx", `---\ntitle: "T"\ndescription: "D"\ndate: "2026-01-01"\ncover: "/images/ratgeber-system.webp"\n---\nBody`),
    ).toThrow(/coverAlt/);
  });
});

describe("selectArticles", () => {
  const base: Omit<Article, "slug" | "date"> = {
    title: "t", description: "d", tags: [], draft: false, readingMinutes: 1, body: "b",
    cover: "/images/ratgeber-termine.webp", coverAlt: "Wasser.",
  };
  const articles: Article[] = [
    { ...base, slug: "old", date: "2026-01-01" },
    { ...base, slug: "new", date: "2026-03-01" },
    { ...base, slug: "draft", date: "2026-02-01", draft: true },
  ];

  it("sorts newest-first and excludes drafts when includeDrafts is false", () => {
    const r = selectArticles(articles, { includeDrafts: false });
    expect(r.map((a) => a.slug)).toEqual(["new", "old"]);
  });

  it("includes drafts (still newest-first) when includeDrafts is true", () => {
    const r = selectArticles(articles, { includeDrafts: true });
    expect(r.map((a) => a.slug)).toEqual(["new", "draft", "old"]);
  });
});

describe("kategorie and leistung frontmatter", () => {
  const base = `---
title: "T"
description: "D"
date: "2026-10-01"
cover: "/images/x.webp"
coverAlt: "Alt"
`;

  it("reads a known kategorie and leistung", () => {
    const a = parseArticle("x.mdx", `${base}kategorie: "Grundlagen"
leistung: "ki-agenten"
---
Text.`);
    expect(a.kategorie).toBe("Grundlagen");
    expect(a.leistung).toBe("ki-agenten");
  });

  it("accepts Meinung as a kategorie for opinion pieces", () => {
    const a = parseArticle("x.mdx", `${base}kategorie: "Meinung"
---
Text.`);
    expect(a.kategorie).toBe("Meinung");
  });

  it("leaves both undefined when absent", () => {
    const a = parseArticle("x.mdx", `${base}---
Text.`);
    expect(a.kategorie).toBeUndefined();
    expect(a.leistung).toBeUndefined();
  });

  it("rejects an unknown kategorie or leistung", () => {
    expect(() => parseArticle("x.mdx", `${base}kategorie: "Sonstiges"
---
Text.`)).toThrow(/kategorie/);
    expect(() => parseArticle("x.mdx", `${base}leistung: "seo"
---
Text.`)).toThrow(/leistung/);
  });
});

describe("bauplan frontmatter", () => {
  const base = `---
title: "T"
description: "D"
date: "2026-10-01"
cover: "/images/x.webp"
coverAlt: "Alt"
`;

  it("reads a known Bauplan slug", () => {
    const a = parseArticle("x.mdx", `${base}bauplan: "makler-bauplan"
---
Text.`);
    expect(a.bauplan).toBe("makler-bauplan");
  });

  it("leaves bauplan undefined when absent", () => {
    expect(parseArticle("x.mdx", `${base}---
Text.`).bauplan).toBeUndefined();
  });

  it("rejects an unknown Bauplan slug instead of rendering a dead link", () => {
    expect(() => parseArticle("x.mdx", `${base}bauplan: "seo-bauplan"
---
Text.`)).toThrow(/has an unknown bauplan/);
  });

  // The three Makler articles are the only ones whose reader has a Bauplan niche.
  it.each(["aus-jeder-anfrage-ein-termin", "crm-antwortet-aber-kein-termin", "warum-makler-anfragen-verlieren"])(
    "%s links to the Makler Bauplan",
    (slug) => {
      expect(getArticleBySlug(slug).bauplan).toBe("makler-bauplan");
    },
  );
});

describe("weiterlesen", () => {
  const x = (slug: string, date: string, kategorie: Article["kategorie"]): Article => ({
    slug, date, kategorie, title: slug, description: "d", tags: [], draft: false, readingMinutes: 1, body: "b", cover: "/c.webp", coverAlt: "c",
  });
  const alle = [x("m3", "2026-06-05", "Meinung"), x("k", "2026-06-04", "Kosten"), x("m2", "2026-06-03", "Meinung"), x("p", "2026-06-02", "Praxis"), x("m1", "2026-06-01", "Meinung")];
  const slugs = (s: string) => weiterlesen(alle.find((a) => a.slug === s)!, alle).map((a) => a.slug);

  it("takes the next two of the same topic and starts over after the oldest", () => {
    expect(slugs("m3")).toEqual(["m2", "m1"]);
    expect(slugs("m2")).toEqual(["m1", "m3"]);
  });

  it("fills up with the newest others when the topic is too small", () => {
    expect(slugs("k")).toEqual(["m3", "m2"]);
  });

  it("finds two for every real article, never itself", () => {
    const echte = getAllArticles({ includeDrafts: false });
    for (const a of echte) {
      const w = weiterlesen(a, echte).map((b) => b.slug);
      expect(new Set(w).size, a.slug).toBe(2);
      expect(w).not.toContain(a.slug);
    }
  });
});
