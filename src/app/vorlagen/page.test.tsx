import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

const params = vi.hoisted(() => ({ src: null as string | null }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(params.src ? { src: params.src } : {}),
}));

import VorlagenPage from "./page";
import { VORLAGEN } from "@/lib/vorlagen";

describe("/vorlagen", () => {
  it("asks for his trade and shows one tile per Bauplan", () => {
    params.src = null;
    const { container } = render(<VorlagenPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Was für einen Betrieb hast du?" })).toBeInTheDocument();
    const tiles = [...container.querySelectorAll("[data-betriebe] a")];
    expect(tiles.map((a) => [a.getAttribute("href"), a.textContent])).toEqual(VORLAGEN.betriebe.map((b) => [`/vorlagen/${b.slug}`, b.name]));
    expect(container).not.toHaveTextContent(/KI-Betriebssystem|Wer macht die Arbeit/);
  });

  it("offers the Prozess-Check, the Claude-Gehirn and the Erstgespräch below", () => {
    params.src = null;
    const { container } = render(<VorlagenPage />);
    expect(screen.getByRole("link", { name: VORLAGEN.check.link.text })).toHaveAttribute("href", "/prozess-check?src=vorlagen");
    expect(screen.getByRole("link", { name: VORLAGEN.claude.link.text })).toHaveAttribute("href", "/claude-gehirn");
    expect(container.querySelectorAll("a[href='/kontakt?src=vorlagen']")).toHaveLength(1);
  });

  it("passes the visitor's src on to every next page", () => {
    params.src = "linkedin";
    render(<VorlagenPage />);
    expect(screen.getByRole("link", { name: "Heizung und Sanitär" })).toHaveAttribute("href", "/vorlagen/shk-bauplan?src=linkedin");
    expect(screen.getByRole("link", { name: VORLAGEN.check.link.text })).toHaveAttribute("href", "/prozess-check?src=linkedin");
  });
});
