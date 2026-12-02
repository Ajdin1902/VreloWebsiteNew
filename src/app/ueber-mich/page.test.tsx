import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ useSearchParams: () => params.value }));

import UeberMichPage, { metadata } from "./page";
import { UEBER_MICH } from "@/lib/ueber-mich";
import { ERFAHRUNG } from "@/lib/referenzen";
import { portraits } from "@/lib/portraits";
import { KARTE } from "@/lib/karte";

beforeEach(() => {
  params.value = new URLSearchParams();
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
});
afterEach(() => vi.unstubAllGlobals());

// The homepage's look, short (Ajdin 2026-12-02): who he is, what he built, for whom today, what the name means.
describe("/ueber-mich", () => {
  it("is the greeting, the story in four headings and the close, nothing else", () => {
    const { container } = render(<UeberMichPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(UEBER_MICH.hero.titel);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      UEBER_MICH.frueher.titel,
      UEBER_MICH.heute.titel,
      ...UEBER_MICH.name.map((k) => k.titel),
      "Fang mit einem an.",
    ]);
    expect(container.innerHTML).not.toMatch(/images\/(bg-|section-texture)/);
  });

  it("opens on his real photo and shows him again beside the last button", () => {
    render(<UeberMichPage />);
    expect(screen.getByRole("img", { name: portraits.tshirt.alt })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: portraits.sitzend.alt })).toBeInTheDocument();
  });

  it("shows the 160 hours as the number of /referenzen", () => {
    render(<UeberMichPage />);
    expect(screen.getByText(ERFAHRUNG.zahl)).toBeInTheDocument();
  });

  // Ajdin 2026-12-02: his father's business stays on /referenzen, no mention and no link here.
  it("leads to the Merak article and not to the cases", () => {
    const { container } = render(<UeberMichPage />);
    expect(container.textContent).not.toMatch(/Vater/);
    expect(container.querySelector('a[href^="/referenzen"]')).toBeNull();
    expect(screen.getByRole("link", { name: "Was heißt eigentlich Merak?" })).toHaveAttribute("href", "/ratgeber/was-heisst-merak");
  });

  it("books the Erstgespräch, keeps the visitor's own source and shows the phone number", () => {
    const { unmount } = render(<UeberMichPage />);
    const ziele = () => screen.getAllByRole("link", { name: "Erstgespräch buchen" }).map((a) => a.getAttribute("href"));
    expect(ziele()).toEqual(["/kontakt?src=ueber-mich", "/kontakt?src=ueber-mich"]);
    expect(document.querySelector('a[href^="/vorlagen"]')).toBeNull();
    expect(screen.getByRole("link", { name: KARTE.phone })).toHaveAttribute("href", `tel:${KARTE.phone.replace(/\s+/g, "")}`);
    unmount();
    params.value = new URLSearchParams("src=linkedin");
    render(<UeberMichPage />);
    expect(ziele()).toEqual(["/kontakt?src=linkedin", "/kontakt?src=linkedin"]);
  });

  it("carries no AI-imagery note any more (removed 2026-10-01)", () => {
    const { container } = render(<UeberMichPage />);
    expect(container.textContent).not.toMatch(/mit KI erzeugt/);
  });

  it("keeps its description in the search-snippet budget", () => {
    expect(String(metadata.description).length).toBeLessThanOrEqual(170);
  });
});
