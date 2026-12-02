import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ useSearchParams: () => params.value }));

import { HOME } from "@/lib/home";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { GARANTIE } from "@/lib/garantie";
import { portraits } from "@/lib/portraits";
import Home from "./page";

beforeEach(() => {
  params.value = new URLSearchParams();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
});
afterEach(() => vi.unstubAllGlobals());

const karte = (text: string) => screen.getByText(text).closest<HTMLElement>("[data-karte]")!;

// Spec docs/superpowers/specs/2026-12-02-homepage-harmonie-design.md.
describe("homepage", () => {
  it("tells the story in Ajdin's order, film first", () => {
    const { container } = render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent)).toEqual([HOME.hero.titel]);
    expect([...container.querySelectorAll("h2")].map((h) => h.textContent?.trim())).toEqual([
      HOME.alltag.heading,
      HOME.mehrArbeit.heading,
      HOME.harmonie.heading,
      HOME.abteilungen.heading,
      HOME.referenzen.heading,
      HOME.start.heading,
      "Fang mit einem an.",
    ]);
    expect(container.querySelectorAll("video")).toHaveLength(1);
  });

  it("books the Erstgespräch in the hero, after the eight and at the close, nothing else", () => {
    const { container } = render(<Home />);
    expect(screen.getAllByRole("link", { name: "Erstgespräch buchen" }).map((a) => a.getAttribute("href"))).toEqual([
      "/kontakt?src=home-hero",
      "/kontakt?src=home-weg",
      "/kontakt?src=home-close",
    ]);
    expect(container.querySelector('a[href^="/vorlagen"]')).toBeNull();
  });

  it("keeps a LinkedIn visitor's source on the way to the eight and the references", () => {
    params.value = new URLSearchParams("src=linkedin");
    render(<Home />);
    expect(screen.getByRole("link", { name: HOME.abteilungen.link })).toHaveAttribute("href", "/leistungen/ki-agenten?src=linkedin");
    expect(screen.getByRole("link", { name: HOME.referenzen.link })).toHaveAttribute("href", "/referenzen?src=linkedin");
  });

  // Ajdin 2026-12-02: blank paper, colour only in the cards, no photo backgrounds.
  it("keeps every section on plain paper", () => {
    const { container } = render(<Home />);
    for (const s of container.querySelectorAll("section")) expect(s).toHaveClass("bg-papier");
    expect(container.innerHTML).not.toMatch(/bg-(problem|proof|karst|werkzeuge|wasichbaue)|hero-flow|section-texture/);
  });

  it("says the owner's pain right under the first heading", () => {
    render(<Home />);
    const h = screen.getByRole("heading", { level: 2, name: HOME.alltag.heading });
    expect(h.nextElementSibling).toHaveTextContent("Jeder braucht etwas von dir. Was liegen bleibt, nimmst du mit nach Hause.");
  });

  it("links the DIHK number to its source", () => {
    render(<Home />);
    const { zahl, zahlText, quelle } = HOME.mehrArbeit;
    expect(within(karte(zahl)).getByText(zahlText)).toBeInTheDocument();
    expect(within(karte(zahl)).getByRole("link")).toHaveAttribute("href", quelle.href);
  });

  it("introduces the eight with name, department and one line, then the OK promise", () => {
    const { container } = render(<Home />);
    const karten = [...container.querySelectorAll<HTMLElement>("[data-assistent]")];
    expect(karten.map((k) => k.dataset.assistent)).toEqual(KI_AGENTEN.assistenten.liste.map((a) => a.id));
    karten.forEach((k, i) => {
      const a = KI_AGENTEN.assistenten.liste[i];
      expect(within(k).getByRole("heading", { level: 3 })).toHaveTextContent(a.name);
      expect(within(k).getByText(a.job)).toBeInTheDocument();
      expect(within(k).getByText(HOME.abteilungen.zeilen[a.id])).toBeInTheDocument();
    });
    const h = screen.getByRole("heading", { level: 2, name: HOME.abteilungen.heading });
    expect(h.nextElementSibling).toHaveTextContent("Zusammen bringen sie dir HARMONIE.");
    expect(h.nextElementSibling!.querySelector(".bg-amber")).not.toBeNull();
    expect(screen.getByRole("link", { name: HOME.abteilungen.link })).toHaveAttribute("href", "/leistungen/ki-agenten");
    expect(within(karte(HOME.abteilungen.ok.titel)).getByText(HOME.abteilungen.ok.text)).toBeInTheDocument();
  });

  // Ajdin 2026-12-02: the family tie stands on /referenzen, one click further, not here.
  it("shows MDZ's number and Alen's words, with the way to both projects", () => {
    render(<Home />);
    expect(within(karte("2 Std./Tag")).getByText(/MDZ Hausmeisterservice/)).toBeInTheDocument();
    expect(screen.getByText(/Ich muss nicht mehr an alles denken\.“$/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: HOME.referenzen.link })).toHaveAttribute("href", "/referenzen");
  });

  it("shows the three steps and the one guarantee", () => {
    render(<Home />);
    for (const s of HOME.start.schritte) expect(screen.getByRole("heading", { level: 3, name: s.titel })).toBeInTheDocument();
    expect(
      within(karte(GARANTIE.titel)).getByText(
        "Der erste Assistent läuft zwei Wochen nach dem Onboarding. Wenn nicht, bekommst du alles zurück, was du bis dahin gezahlt hast.",
      ),
    ).toHaveClass("font-serif");
  });

  it("closes with Ajdin's face", () => {
    render(<Home />);
    expect(screen.getByAltText(portraits.sitzend.alt)).toBeInTheDocument();
  });
});
