import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ useSearchParams: () => params.value }));

import UeberMichPage, { metadata } from "./page";
import { UEBER_MICH } from "@/lib/ueber-mich";
import { ERFAHRUNG, referenzen } from "@/lib/referenzen";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import { HOME } from "@/lib/home";
import { linkedinProfileUrl } from "@/lib/site";
import { portraits } from "@/lib/portraits";
import { KARTE } from "@/lib/karte";

beforeEach(() => {
  params.value = new URLSearchParams();
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
});
afterEach(() => vi.unstubAllGlobals());

// The homepage's look, short (Ajdin 2026-12-02): who he is, what he built, for whom today, what the name means.
describe("/ueber-mich", () => {
  it("is the greeting, his reason, the promises, the name and the close, nothing else", () => {
    const { container } = render(<UeberMichPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(UEBER_MICH.hero.titel);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      UEBER_MICH.warum.titel,
      UEBER_MICH.beratung.titel,
      UEBER_MICH.betrieb.titel,
      ...UEBER_MICH.zusagen.map((z) => z.titel),
      GARANTIE.titel,
      UEBER_MICH.name.titel,
      "Fang mit einem an.",
    ]);
    expect(container.innerHTML).not.toMatch(/images\/(bg-|section-texture)/);
  });

  // The trust round (Ajdin 2026-12-02): a named client, what if he is ill, what if it fails, look him up.
  it("shows Alen's words with his name and logo, no quote without a name", () => {
    const { container } = render(<UeberMichPage />);
    const zitate = container.querySelectorAll("blockquote");
    expect(zitate).toHaveLength(1);
    expect(zitate[0]).toHaveTextContent(HOME.harmonie.stimme.text);
    expect(zitate[0].closest("figure")).toHaveTextContent(/Alen Purisic.*Velp/);
    expect(screen.getByRole("img", { name: "Velp" })).toBeInTheDocument();
  });

  it("answers what happens when he is ill and links the guarantee's conditions", () => {
    const { container } = render(<UeberMichPage />);
    expect(container.textContent).toMatch(/läuft weiter, auch wenn ich im Urlaub oder krank bin/);
    expect(screen.getByRole("link", { name: GARANTIE.faqLink })).toHaveAttribute("href", faqHref(GARANTIE.faqFrage));
  });

  it("links his own LinkedIn profile at the top, above his name", () => {
    render(<UeberMichPage />);
    const link = screen.getByRole("link", { name: UEBER_MICH.hero.linkedin });
    expect(link).toHaveAttribute("href", linkedinProfileUrl);
    expect(link.compareDocumentPosition(screen.getByRole("heading", { level: 1 })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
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

  // Ajdin 2026-12-21: the business side. The consulting in the group (four steps) and
  // 13 years in his father's business; the family tie is named (UWG §5a), the number is MDZ's.
  it("shows the consulting steps and the years in his father's business", () => {
    const { container } = render(<UeberMichPage />);
    expect(container.querySelectorAll("[data-schritte] li")).toHaveLength(UEBER_MICH.beratung.schritte.length);
    expect(container.textContent).toMatch(/Betrieb meines Vaters/);
    expect(container.querySelectorAll("[data-gelernt] li")).toHaveLength(UEBER_MICH.betrieb.gelernt.length);
    expect(container.querySelectorAll("[data-haken] li")).toHaveLength(UEBER_MICH.betrieb.automatisiert.length);
    expect(screen.getByText(referenzen.find((r) => r.slug === "mdz")!.zahl!.wert)).toBeInTheDocument();
  });

  it("leads to the Merak article and not to the cases", () => {
    const { container } = render(<UeberMichPage />);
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
