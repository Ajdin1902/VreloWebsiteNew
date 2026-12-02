import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import { ReiheBauplanPage } from "./ReiheBauplanPage";
import { reiheNischen } from "@/lib/bauplanReihe";
import { web } from "@/lib/bauplanReihe/shared";

const shk = reiheNischen.shk;

// Ajdin 2026-12-02: same order on every Bauplan page: what goes wrong, the form beside it, what is inside, the close.
describe("ReiheBauplanPage", () => {
  it("opens on the trade's own pain, with the form before anything else", () => {
    const { container } = render(<ReiheBauplanPage data={shk} form={<div data-testid="slot" />} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(`${shk.schmerz}.`);
    expect(screen.getByText(shk.kicker)).toBeInTheDocument();
    expect([...container.querySelectorAll("section[id]")].map((s) => s.id)).toEqual(["schmerz", "pdf", "inhalt", "prozess-check", "garantie"]);
    expect(container.querySelector("#pdf")).toContainElement(screen.getByTestId("slot"));
    expect(container.querySelector("#pdf")).toHaveTextContent("Kostenlos, 8 Seiten. Ich schicke ihn dir per E-Mail.");
    expect(screen.getByText(web.wegSatz)).toBeInTheDocument();
  });

  it("announces each circled verb as a loss, and only where one exists", () => {
    const { container } = render(<ReiheBauplanPage data={shk} />);
    const items = [...container.querySelectorAll("#schmerz ol > li")];
    expect(items).toHaveLength(shk.auftragsweg.length);
    shk.auftragsweg.forEach((s, i) => {
      expect(items[i].querySelectorAll(".sr-only")).toHaveLength(s.verlust ? 1 : 0);
      expect(items[i]).toHaveTextContent(s.verlust ? `${s.schritt}Verlust: ${s.verlust}` : s.schritt);
    });
    expect(shk.auftragsweg.some((s) => !s.verlust)).toBe(true);
  });

  // Ajdin 2026-12-02: the five chapter names said nothing and were the same on 14 pages.
  it.each(Object.values(reiheNischen))("shows what $slug gets: the first task, its programs, the list", (n) => {
    const { container } = render(<ReiheBauplanPage data={n} />);
    const inhalt = container.querySelector("#inhalt")!;
    expect(inhalt.querySelectorAll("h3")).toHaveLength(3);
    expect(inhalt.querySelector("[data-aufgabe] h3")).toHaveTextContent(n.ersteAufgabe.titel);
    expect(inhalt).toHaveTextContent(n.ersteAufgabe.text);
    for (const p of n.programme) expect(inhalt).toHaveTextContent(p);
    expect(inhalt).toHaveTextContent(web.liste.titel);
    expect(container).not.toHaveTextContent("KI-Betriebssystem");
  });

  it("offers the Prozess-Check to whoever has no time for the PDF", () => {
    render(<ReiheBauplanPage data={shk} />);
    expect(screen.getByRole("heading", { level: 2, name: "Keine Zeit für acht Seiten?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Prozess-Check starten" })).toHaveAttribute("href", "/prozess-check?src=bauplan-shk");
    for (const n of Object.values(reiheNischen)) expect(n.pages, n.slug).toBe(8);
  });

  it("books the Erstgespräch with the Bauplan's own src", () => {
    render(<ReiheBauplanPage data={shk} />);
    expect(screen.getByRole("link", { name: /Erstgespräch buchen/ })).toHaveAttribute("href", "/kontakt?src=bauplan-shk");
  });
});
