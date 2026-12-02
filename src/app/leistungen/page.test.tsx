import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import LeistungenPage from "./page";
import { LEISTUNGEN, leistungen } from "@/lib/leistungenPages";
import { GARANTIE } from "@/lib/garantie";
import { faqHref } from "@/lib/faq";
import { HOME } from "@/lib/home";
import { referenzen } from "@/lib/referenzen";

describe("/leistungen", () => {
  it("asks what he wants to get rid of and leads to the three services", () => {
    render(<LeistungenPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Was soll dir jemand abnehmen?");
    for (const l of leistungen) expect(screen.getByRole("link", { name: `${l.label} ansehen` })).toHaveAttribute("href", l.href);
    for (const k of LEISTUNGEN.karten) expect(screen.getByRole("heading", { level: 2, name: k.titel })).toBeInTheDocument();
  });

  it("shows the three steps with the Fahrplan and the guarantee", () => {
    const { container } = render(<LeistungenPage />);
    expect(container.querySelectorAll("ol > li")).toHaveLength(3);
    expect(screen.getByRole("heading", { level: 3, name: "Fahrplan" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: LEISTUNGEN.umsetzung.titel })).toBeInTheDocument();
    expect(container).not.toHaveTextContent("Dein erster Assistent");
    expect(container).toHaveTextContent(GARANTIE.titel);
  });

  it("proves it with Alen's words and leads to the Referenzen", () => {
    render(<LeistungenPage />);
    expect(screen.getByText(referenzen.find((r) => r.slug === "velp")!.stimme.text)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: LEISTUNGEN.beweis.link })).toHaveAttribute("href", "/referenzen");
  });

  it("answers the cost question through the FAQ, without a price", () => {
    const { container } = render(<LeistungenPage />);
    expect(screen.getByRole("link", { name: HOME.fragen.kostenLink })).toHaveAttribute("href", faqHref(HOME.fragen.kostenFrage));
    expect(container).not.toHaveTextContent("€");
  });

  it("books the Erstgespräch, never the Vorlagen", () => {
    const { container } = render(<LeistungenPage />);
    expect(container.querySelectorAll("a[href='/kontakt?src=leistungen']")).toHaveLength(2);
    expect(container.querySelector("a[href^='/vorlagen']")).toBeNull();
  });
});
