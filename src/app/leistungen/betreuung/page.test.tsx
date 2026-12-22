import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import BetreuungPage, { metadata } from "./page";
import { BETREUUNG } from "@/lib/leistungenPages";
import { WARTUNG_FEHLERZEIT, WARTUNG_HINWEIS, wartungTiers } from "@/lib/wartung";
import { canonical } from "@/lib/site";
import { GARANTIE } from "@/lib/garantie";

const karten = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>("[data-stufe]")];

describe("/leistungen/betreuung", () => {
  it("keeps its address and search title", () => {
    expect(metadata.title).toBe(BETREUUNG.meta.title);
    expect(metadata.alternates?.canonical).toBe(canonical("/leistungen/betreuung"));
  });

  it("shows the three tiers: result, four points", () => {
    const { container } = render(<BetreuungPage />);
    expect(karten(container)).toHaveLength(3);
    karten(container).forEach((k, i) => {
      const t = wartungTiers[i];
      expect(within(k).getByRole("heading", { level: 3 })).toHaveTextContent(t.name);
      for (const e of t.zeilen.ergebnis) expect(k).toHaveTextContent(e);
      expect(k.querySelectorAll("li")).toHaveLength(4);
      for (const p of t.kurz) expect(k).toHaveTextContent(p);
    });
    expect(karten(container)[2]).toHaveTextContent("Für höchstens zwei Betriebe");
  });

  // Ajdin 2026-12-22: no prices here for now, cards and table alike.
  it("shows no price", () => {
    const { container } = render(<BetreuungPage />);
    expect(container).not.toHaveTextContent(/€|Euro|netto|Auf Anfrage/);
    for (const t of wartungTiers) if (t.preisNetto) expect(container).not.toHaveTextContent(String(t.preisNetto));
  });

  // Ajdin 2026-11-12: no tier is pushed.
  it("marks no tier as the suggested one", () => {
    const { container } = render(<BetreuungPage />);
    expect(new Set(karten(container).map((k) => k.className)).size).toBe(1);
  });

  it("keeps the fine print visible and the full comparison one click away", () => {
    const { container } = render(<BetreuungPage />);
    const details = container.querySelector("details")!;
    expect(details.open).toBe(false);
    expect(details.querySelector("summary")).toHaveTextContent(BETREUUNG.vergleich);
    expect(details.querySelector("table")).not.toBeNull();
    for (const s of [WARTUNG_HINWEIS, WARTUNG_FEHLERZEIT]) expect(screen.getByText(s, { exact: false }).closest("details")).toBeNull();
  });

  // The two weeks count for a build, not for Betreuung (UWG §5).
  it("does not promise the build guarantee here", () => {
    const { container } = render(<BetreuungPage />);
    expect(container).not.toHaveTextContent(GARANTIE.titel);
  });

  it("books the Erstgespräch with its own src", () => {
    const { container } = render(<BetreuungPage />);
    expect(container.querySelectorAll("a[href='/kontakt?src=leistung-betreuung']")).toHaveLength(2);
  });
});
