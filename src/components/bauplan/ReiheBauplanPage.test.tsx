import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import { ReiheBauplanPage } from "./ReiheBauplanPage";
import { reiheNischen } from "@/lib/bauplanReihe";
import { deckblatt, inhaltWeb, wochenplan } from "@/lib/bauplanReihe/shared";

const shk = reiheNischen.shk;

// Ajdin 2026-12-02: same order on every Bauplan page: what goes wrong, the form beside it, what is inside, the close.
describe("ReiheBauplanPage", () => {
  it("opens on the trade's own pain, with the form before anything else", () => {
    const { container } = render(<ReiheBauplanPage data={shk} form={<div data-testid="slot" />} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(`${shk.schmerz}.`);
    expect(screen.getByText(shk.kicker)).toBeInTheDocument();
    expect([...container.querySelectorAll("section[id]")].map((s) => s.id)).toEqual(["schmerz", "pdf", "inhalt"]);
    expect(container.querySelector("#pdf")).toContainElement(screen.getByTestId("slot"));
    expect(container.querySelector("#pdf")).toHaveTextContent("Kostenlos, 8 Seiten. Ich schicke ihn dir per E-Mail.");
    expect(screen.getByText(deckblatt.kreisSatz)).toBeInTheDocument();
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

  it("says in plain words what the five chapters hold", () => {
    const { container } = render(<ReiheBauplanPage data={shk} />);
    expect(inhaltWeb).toHaveLength(wochenplan.tage.length);
    const inhalt = container.querySelector("#inhalt")!;
    wochenplan.tage.forEach((t, i) => {
      expect(inhalt).toHaveTextContent(t);
      expect(inhalt).toHaveTextContent(inhaltWeb[i]);
    });
    expect(inhalt).toHaveTextContent(wochenplan.schluss);
    expect(container).not.toHaveTextContent("KI-Betriebssystem");
  });

  it("books the Erstgespräch with the Bauplan's own src", () => {
    render(<ReiheBauplanPage data={shk} />);
    expect(screen.getByRole("link", { name: /Erstgespräch buchen/ })).toHaveAttribute("href", "/kontakt?src=bauplan-shk");
  });
});
