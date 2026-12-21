import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ useSearchParams: () => params.value }));

import SoArbeiteIchPage, { metadata } from "./page";
import { SO_ARBEITE_ICH as S } from "@/lib/soArbeiteIch";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import { portraits } from "@/lib/portraits";

beforeEach(() => {
  params.value = new URLSearchParams();
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
});
afterEach(() => vi.unstubAllGlobals());

// Ajdin 2026-12-21: how I work, short; headlines carry the page.
describe("/so-arbeite-ich", () => {
  it("has the title, then one headline per section and the close", () => {
    render(<SoArbeiteIchPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(S.kopf.titel);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      S.weg.titel, S.garantie.titel, S.zahlung.titel, S.bonus.titel, S.person.titel, S.eigentum.titel, S.abo.titel, S.betreuung.titel, KI_AGENTEN.abschluss.heading,
    ]);
  });

  // Every guarantee card on the site links to #garantie, so the conditions must be there (UWG § 5).
  it("shows the guarantee with its conditions under #garantie", () => {
    render(<SoArbeiteIchPage />);
    const g = document.getElementById("garantie")!;
    expect(g).not.toBeNull();
    expect(g.className).toMatch(/(^|\s)scroll-mt-/);
    for (const b of GARANTIE.bedingungen) expect(g).toHaveTextContent(b);
    for (const k of S.garantie.karten) expect(g).toHaveTextContent(k.titel);
    expect(within(g).getByRole("link", { name: S.garantie.faqLink })).toHaveAttribute("href", faqHref(GARANTIE.faqFrage));
  });

  it("links the Betreuung page and books the Erstgespräch once", () => {
    render(<SoArbeiteIchPage />);
    expect(screen.getByRole("link", { name: S.betreuung.link.text })).toHaveAttribute("href", "/leistungen/betreuung");
    const cta = screen.getAllByRole("link", { name: "Erstgespräch buchen" });
    expect(cta).toHaveLength(1);
    expect(cta[0]).toHaveAttribute("href", "/kontakt?src=so-arbeite-ich");
  });

  it("uses the stored pictures: the Fahrplan example in the hero, the robot and the real portrait", () => {
    const { container } = render(<SoArbeiteIchPage />);
    expect(screen.getByAltText(S.kopf.bild.alt)).toBeInTheDocument();
    // Ajdin 2026-12-21: no picture inside the step cards, they grew too tall.
    expect(container.querySelectorAll("ol img")).toHaveLength(0);
    expect(screen.getByAltText(S.bonus.bild.alt)).toBeInTheDocument();
    expect(screen.getByAltText(S.betreuung.bild.alt)).toBeInTheDocument();
    // Ajdin 2026-12-21: landscape and water, no robot.
    const abo = container.querySelector('section[aria-labelledby="abo"] img')!;
    expect(abo.getAttribute("src")).toContain("bg-steps");
    expect(screen.getAllByAltText(portraits.sitzend.alt).length).toBeGreaterThanOrEqual(2);
  });

  // Ajdin 2026-12-21: the bonus is marked clearly, on every card.
  it("marks every bonus card as free", () => {
    render(<SoArbeiteIchPage />);
    expect(screen.getAllByText("Gratis")).toHaveLength(S.bonus.punkte.length);
  });

  it("puts a Kostenlos badge on the first four steps", () => {
    const { container } = render(<SoArbeiteIchPage />);
    const karten = [...container.querySelectorAll("ol > li")];
    expect(karten.map((li) => li.textContent?.includes(S.weg.marke))).toEqual([
      true, true, true, true, false, false, false, false,
    ]);
  });

  // Ajdin 2026-12-21: picture left, text right.
  it("puts the picture before the text in the one-time payment section", () => {
    const { container } = render(<SoArbeiteIchPage />);
    const abo = container.querySelector('section[aria-labelledby="abo"]')!;
    const img = abo.querySelector("img")!;
    const h2 = abo.querySelector("h2")!;
    expect(img.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  // Review 2026-12-21: the closing card offers the phone number like the other pages.
  it("offers the phone number in the closing card", () => {
    const { container } = render(<SoArbeiteIchPage />);
    expect(container.querySelector('a[href^="tel:"]')).not.toBeNull();
  });

  it("sets title and description only", () => {
    expect(metadata.title).toBe("So arbeite ich");
    expect(metadata.description).toBeTruthy();
    expect(metadata).not.toHaveProperty("openGraph");
  });
});
