import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(), notFound: () => { throw new Error("404"); } }));
vi.mock("next-mdx-remote/rsc", () => ({ MDXRemote: ({ source }: { source: string }) => <div data-testid="text">{source}</div> }));

import RatgeberPage from "./page";
import ArticlePage from "./[slug]/page";
import { getAllArticles } from "@/lib/ratgeber";

const artikel = async (slug: string) => render(await ArticlePage({ params: Promise.resolve({ slug }) }));

// Ajdin 2026-12-02: the homepage's look, no banner, the Erstgespräch at the end.
describe("/ratgeber", () => {
  it("says what it is for and links every article", () => {
    const { container } = render(<RatgeberPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Kurz erklärt, für Betriebe." })).toBeInTheDocument();
    expect(new Set([...container.querySelectorAll('a[href^="/ratgeber/"]')].map((a) => a.getAttribute("href")))).toEqual(
      new Set(getAllArticles().map((a) => `/ratgeber/${a.slug}`)),
    );
    expect(screen.getByRole("link", { name: /Erstgespräch buchen/ })).toHaveAttribute("href", "/kontakt?src=ratgeber");
  });
});

describe("/ratgeber/<slug>", () => {
  // Both explain things Ajdin no longer sells on their own.
  it.each(["was-ist-ein-ki-server", "ki-betriebssystem-drei-stufen"])("leads %s to the KI-Assistenten", async (slug) => {
    await artikel(slug);
    expect(screen.getByRole("link", { name: /KI-Assistenten/ })).toHaveAttribute("href", "/leistungen/ki-agenten");
  });

  it("leads a Makler article to the Makler Bauplan", async () => {
    await artikel("warum-makler-anfragen-verlieren");
    expect(screen.getByRole("link", { name: /Bauplan für Immobilienmakler/ })).toHaveAttribute("href", "/vorlagen/makler-bauplan");
  });

  it("offers two more articles and the Erstgespräch under every article", async () => {
    const { container } = await artikel("ki-videos-was-ist-echt");
    expect(container.querySelector("[data-naechstes]")).toBeNull();
    expect(container.querySelectorAll("[data-weiterlesen] a")).toHaveLength(2);
    expect(screen.getByRole("link", { name: /Erstgespräch buchen/ })).toHaveAttribute("href", "/kontakt?src=ratgeber");
  });
});
