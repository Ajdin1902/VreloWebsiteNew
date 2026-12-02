import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import FaqPage from "./page";
import { faqGroups } from "@/lib/faq";

// Ajdin 2026-12-02: the homepage's look, no banner picture.
describe("/faq", () => {
  it("opens on the headline without a picture", () => {
    const { container } = render(<FaqPage />);
    const h1 = screen.getByRole("heading", { level: 1, name: "Häufige Fragen." });
    expect(container.querySelector("h1")!.parentElement!.querySelector("img")).toBeNull();
    expect(h1).toBeInTheDocument();
  });

  it("shows every group with its questions, only the first one open", () => {
    const { container } = render(<FaqPage />);
    for (const g of faqGroups) expect(screen.getByRole("heading", { level: 2, name: g.theme })).toBeInTheDocument();
    const fragen = [...container.querySelectorAll("details")];
    expect(fragen).toHaveLength(11);
    expect(fragen.map((d) => d.open)).toEqual(fragen.map((_, i) => i === 0));
  });

  it("closes on the Erstgespräch and the phone number", () => {
    render(<FaqPage />);
    expect(screen.getByRole("link", { name: /Erstgespräch buchen/ })).toHaveAttribute("href", "/kontakt?src=faq");
    expect(screen.getByRole("link", { name: "+49 160 8525339" })).toBeInTheDocument();
  });
});
