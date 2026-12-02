// src/components/ratgeber/ArticleCard.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArticleCard, NeuesterArtikel } from "./ArticleCard";
import type { Article } from "@/lib/ratgeber";

const article: Article = {
  slug: "mein-artikel", title: "Mein Artikel", description: "Worum es geht.",
  date: "2026-05-28", tags: ["Termine"], kategorie: "Praxis", draft: false, readingMinutes: 6, body: "b",
  cover: "/images/ratgeber-termine.webp", coverAlt: "Ruhige Wasserringe.",
};

describe("ArticleCard", () => {
  // Ajdin 2026-12-02: only title, topic and reading time, the whole card is the link.
  it("shows topic, reading time and title, nothing else", () => {
    const { container } = render(<ArticleCard article={article} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/ratgeber/mein-artikel");
    expect(link.textContent).toBe("Praxis · 6 MinMein Artikel");
    expect(container.querySelector("img")).toBeNull();
  });

  it("shows an Entwurf marker for drafts", () => {
    render(<ArticleCard article={{ ...article, draft: true }} />);
    expect(screen.getByText(/Entwurf/)).toBeInTheDocument();
  });

  it("can render its title one level down, under a heading", () => {
    render(<ArticleCard article={article} headingLevel="h3" />);
    expect(screen.getByRole("heading", { level: 3, name: "Mein Artikel" })).toBeInTheDocument();
  });
});

describe("NeuesterArtikel", () => {
  it("adds the picture and the first lines", () => {
    render(<NeuesterArtikel article={article} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/ratgeber/mein-artikel");
    expect(link).toHaveTextContent("Worum es geht.");
    expect(screen.getByAltText("Ruhige Wasserringe.")).toBeInTheDocument();
  });
});
