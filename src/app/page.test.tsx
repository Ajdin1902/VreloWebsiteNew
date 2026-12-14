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
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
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
      HOME.beispiel.heading,
      HOME.referenzen.heading,
      HOME.ich.heading,
      HOME.start.heading,
      HOME.fragen.heading,
      HOME.abschluss.heading,
    ]);
    expect(container.querySelectorAll("video")).toHaveLength(1);
  });

  it("books the Erstgespräch in the hero and after the eight, and closes on the free Fahrplan", () => {
    const { container } = render(<Home />);
    expect(screen.getAllByRole("link", { name: "Erstgespräch buchen" }).map((a) => a.getAttribute("href"))).toEqual([
      "/kontakt?src=home-hero",
      "/kontakt?src=home-weg",
    ]);
    const fahrplan = screen.getByRole("link", { name: "Kostenlosen Vorab-Fahrplan holen" });
    expect(fahrplan).toHaveAttribute("href", "/prozess-check?src=home-close");
    expect(fahrplan).toHaveClass("bg-amber", "min-h-11");
    expect(screen.getByText("7 kurze Schritte. 1 detaillierter Vorab-Fahrplan ein paar Minuten später für dich. Kostenlos.")).toBeInTheDocument();
    expect(container.querySelector('a[href^="/vorlagen"]')).toBeNull();
    // One colour means „click“: every call button is amber, as in the header.
    for (const a of screen.getAllByRole("link", { name: "Erstgespräch buchen" })) expect(a).toHaveClass("bg-amber", "min-h-11");
  });

  it("keeps a LinkedIn visitor's source on the way to the eight and the references", () => {
    params.value = new URLSearchParams("src=linkedin");
    render(<Home />);
    expect(screen.getByRole("link", { name: HOME.abteilungen.link })).toHaveAttribute("href", "/leistungen/ki-agenten?src=linkedin");
    expect(screen.getByRole("link", { name: "Kostenlosen Vorab-Fahrplan holen" })).toHaveAttribute("href", "/prozess-check?src=linkedin");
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

  it("introduces the eight by department and one line, without names, then the OK promise", () => {
    const { container } = render(<Home />);
    const karten = [...container.querySelectorAll<HTMLElement>("[data-assistent]")];
    expect(karten.map((k) => k.dataset.assistent)).toEqual(KI_AGENTEN.assistenten.liste.map((a) => a.id));
    karten.forEach((k, i) => {
      const a = KI_AGENTEN.assistenten.liste[i];
      expect(within(k).getByRole("heading", { level: 3 })).toHaveTextContent(a.job);
      // Ajdin 2026-12-06: departments only; the data holds no names (kiAgenten.test.ts).
      expect(k.querySelector("img")).toHaveAttribute("alt", "");
      expect(within(k).getByText(HOME.abteilungen.zeilen[a.id])).toBeInTheDocument();
    });
    const h = screen.getByRole("heading", { level: 2, name: HOME.abteilungen.heading });
    expect(h.querySelector(".bg-amber")).toHaveTextContent(/^HARMONIE.$/);
    expect(h.nextElementSibling).toHaveTextContent(HOME.abteilungen.erklaerung);
    expect(h.nextElementSibling!.nextElementSibling).toBe(karten[0].parentElement);
    // One card colour, so the eight read as one team.
    expect(new Set(karten.map((k) => k.className)).size).toBe(1);
    // Critique 2026-12-05: the eight are a team that grows; the line stands right under the cards.
    expect(karten[0].parentElement!.nextElementSibling).toHaveTextContent(HOME.abteilungen.wachsen);
    expect(screen.getByRole("link", { name: HOME.abteilungen.link })).toHaveAttribute("href", "/leistungen/ki-agenten");
    expect(within(karte(HOME.abteilungen.ok.titel)).getByText(HOME.abteilungen.ok.text)).toBeInTheDocument();
  });

  // The family tie stands beside MDZ's name wherever MDZ is a reference (UWG §5a; back on the homepage 2026-12-02).
  it("shows MDZ's number with the family tie and Alen's words, with the way to both projects", () => {
    render(<Home />);
    expect(within(karte("2 Std./Tag")).getByText(/MDZ Hausmeisterservice.*Betrieb meines Vaters/)).toBeInTheDocument();
    expect(screen.getByText(/Nichts bleibt liegen und alle Deadlines werden eingehalten\.“$/)).toBeInTheDocument();
    expect(screen.getAllByText("Alen Purisic")).toHaveLength(2);
    expect(screen.getByRole("heading", { level: 3, name: "Vom Angebot bis zum Kundenordner läuft alles von selbst." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: HOME.referenzen.link })).toHaveAttribute("href", "/referenzen");
  });

  it("shows the three steps and the one guarantee", () => {
    render(<Home />);
    for (const s of HOME.start.schritte) expect(screen.getByRole("heading", { level: 3, name: s.titel })).toBeInTheDocument();
    const text = screen.getByText(HOME.start.garantie);
    // Critique 2026-12-05: the same face as on /referenzen and /ueber-mich, no upright Fraunces.
    expect(text).not.toHaveClass("font-serif");
    expect(within(text.closest<HTMLElement>("[data-karte]")!).getByText(GARANTIE.titel)).toBeInTheDocument();
  });

  // Critique 2026-12-02: the ask gives something back right at the first button.
  it("says what the call costs and the guarantee beside the first button", () => {
    render(<Home />);
    const hero = screen.getByRole("heading", { level: 1 }).closest("section")!;
    expect(within(hero).getByText(/30 Minuten, kostenlos\./)).toBeInTheDocument();
    expect(within(hero).getByText(GARANTIE.titel)).toBeInTheDocument();
  });

  it("shows a real assistant at work, named as MDZ's", () => {
    render(<Home />);
    const k = karte(HOME.beispiel.quelle);
    for (const p of HOME.beispiel.punkte) expect(screen.getByText(p)).toBeInTheDocument();
    expect(k.querySelector("video, img")).not.toBeNull();
  });

  it("introduces Ajdin with a real photo before the steps say ich", () => {
    render(<Home />);
    const k = screen.getByRole("heading", { level: 2, name: HOME.ich.heading }).closest("section")!;
    expect(within(k).getByAltText(portraits.stehend.alt)).toBeInTheDocument();
    expect(within(k).getByRole("link", { name: HOME.ich.link })).toHaveAttribute("href", "/ueber-mich");
  });

  // The robots are introduced once, at the eight (and stand in a row at the close).
  it("shows each robot once in the story", () => {
    const { container } = render(<Home />);
    expect(container.querySelectorAll('img[src*="assistenten"]')).toHaveLength(9);
  });

  it("answers the owner's questions before the close", () => {
    render(<Home />);
    const s = screen.getByRole("heading", { level: 2, name: HOME.fragen.heading }).closest("section")!;
    for (const f of HOME.fragen.fragen) expect(within(s).getByText(f)).toBeInTheDocument();
    // Ajdin 2026-12-02: no price link on the homepage.
    expect(within(s).queryAllByRole("link")).toEqual([]);
  });

  it("closes with Ajdin's face", () => {
    render(<Home />);
    expect(screen.getByAltText(portraits.sitzend.alt)).toBeInTheDocument();
  });
});
