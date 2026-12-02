// src/components/ratgeber/ArticleHeader.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArticleHeader } from "./ArticleHeader";
import type { Article } from "@/lib/ratgeber";

const article: Article = {
  slug: "x", title: "Der Titel", description: "Die kurze Einleitung.",
  date: "2026-05-28", tags: ["Termine", "Automatisierung"], kategorie: "Praxis",
  draft: false, readingMinutes: 6, body: "b",
  cover: "/images/ratgeber-termine.webp", coverAlt: "Wasser.",
};

describe("ArticleHeader", () => {
  it("shows title, first lines and date, reading time, topic", () => {
    render(<ArticleHeader article={article} />);
    expect(screen.getByRole("heading", { level: 1, name: "Der Titel" })).toBeInTheDocument();
    expect(screen.getByText("Die kurze Einleitung.")).toBeInTheDocument();
    expect(screen.getByText("28. Mai 2026 · 6 Min · Praxis")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Alle Artikel/ })).toHaveAttribute("href", "/ratgeber");
  });

  it("breaks the long compounds at the joint", () => {
    render(<ArticleHeader article={{ ...article, title: "Was ist Prozessautomatisierung? Termine, Prozesse" }} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Was ist Prozess\u00ADautomatisierung? Termine, Prozesse");
  });

  it("marks drafts", () => {
    render(<ArticleHeader article={{ ...article, draft: true }} />);
    expect(screen.getByText(/Entwurf/)).toBeInTheDocument();
  });
});
