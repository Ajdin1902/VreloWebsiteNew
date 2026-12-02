import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import { KI_AGENTEN } from "@/lib/kiAgenten";
import { portraits } from "@/lib/portraits";
import { AgentenHero } from "./AgentenHero";
import { ErgebnisKarten } from "./ErgebnisKarten";
import { AssistentenRaster } from "./AssistentenRaster";
import { LetztesWort } from "./LetztesWort";
import { Abschluss } from "./Abschluss";
import { FELD } from "./felder";

const { src } = KI_AGENTEN;

describe("KI-Agenten sections", () => {
  it("hero: one h1, the 8, the goal and the booking link", () => {
    const { container } = render(<AgentenHero hero={KI_AGENTEN.hero} src={src} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(KI_AGENTEN.hero.titel);
    // The word over the picture is decoration, one letter per robot; the alt text says it.
    expect(container.querySelector("[data-wort]")).toHaveTextContent("HARMONIE");
    expect(container.querySelector("[data-wort]")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByAltText(/HARMONIE/)).toBeInTheDocument();
    expect(container).toHaveTextContent("8");
    expect(container).toHaveTextContent(KI_AGENTEN.hero.ziel);
    expect(container).toHaveTextContent("30 Minuten, kostenlos.");
    expect(container.querySelectorAll("a[href='/kontakt?src=agenten']")).toHaveLength(1);
  });

  it("ergebnisse: heading and three pictures", () => {
    render(<ErgebnisKarten ergebnisse={KI_AGENTEN.ergebnisse} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Das ändert sich bei euch.");
    for (const k of KI_AGENTEN.ergebnisse.karten) expect(screen.getByAltText(k.alt)).toBeInTheDocument();
  });

  it("raster: the eight in order, name, job and three ticks each, the owner's apart", () => {
    const { container } = render(<AssistentenRaster assistenten={KI_AGENTEN.assistenten} />);
    const karten = [...container.querySelectorAll<HTMLElement>("[data-assistent]")];
    expect(karten.map((k) => k.dataset.assistent)).toEqual(KI_AGENTEN.assistenten.liste.map((a) => a.id));
    karten.forEach((k, i) => {
      const a = KI_AGENTEN.assistenten.liste[i];
      expect(within(k).getByRole("heading", { level: 3 })).toHaveTextContent(a.name);
      expect(within(k).getByText(a.job)).toBeInTheDocument();
      expect(k.querySelectorAll("[data-haken] li")).toHaveLength(3);
      // Ajdin 2026-12-01: no self-description sentence on the cards, only the ticks.
      expect(k.textContent).not.toContain("„");
      // Ajdin 2026-12-02: only the name and the job, no „Digitaler Assistent“ line.
      expect(k.textContent).not.toMatch(/Assistent/i);
    });
    expect([...container.querySelectorAll("[data-oberste]")].map((k) => k.getAttribute("data-assistent"))).toEqual(["inhaber"]);
  });

  // Review 2026-12-02: papier on honig is 1.59:1, the card read „dmor“.
  it("raster: the coloured initial is readable on every field", () => {
    const hell = ["gletscher", "sonnenlicht", "honig"] as const;
    for (const f of hell) expect(FELD[f].initiale, f).not.toMatch(/text-(papier|honig|amber)/);
  });

  it("letztes wort: the three choices are text, not controls", () => {
    const { container } = render(<LetztesWort letztesWort={KI_AGENTEN.letztesWort} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Du hast das letzte Wort.");
    for (const k of ["Jetzt senden", "Später senden", "Ändern"]) expect(container).toHaveTextContent(k);
    expect(container.querySelector("button")).toBeNull();
    expect(container.querySelector("a")).toBeNull();
  });

  it("abschluss: heading, booking link and Ajdin's face", () => {
    const { container } = render(<Abschluss abschluss={KI_AGENTEN.abschluss} src={src} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Fang mit einem an.");
    expect(container.querySelector("a[href='/kontakt?src=agenten']")).not.toBeNull();
    expect(screen.getByAltText(portraits.sitzend.alt)).toBeInTheDocument();
  });
});
