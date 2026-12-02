import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ useSearchParams: () => params.value }));

import ReferenzenPage, { metadata } from "./page";
import { ERFAHRUNG, referenzen, referenzAnchorId } from "@/lib/referenzen";
import { GARANTIE } from "@/lib/garantie";

beforeEach(() => {
  params.value = new URLSearchParams();
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
});
afterEach(() => vi.unstubAllGlobals());

const [mdz] = referenzen;
const fall = (slug: string) => document.getElementById(referenzAnchorId(slug))!;

// The homepage's look (Ajdin 2026-12-02): blank paper, colour only inside cards, short.
describe("/referenzen", () => {
  it("is the headline, the two cases, one row and the close, nothing else", () => {
    const { container } = render(<ReferenzenPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Das sagen die Kunden.");
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([...referenzen.map((r) => r.titel), "Fang mit einem an."]);
    expect(container.innerHTML).not.toMatch(/images\/bg-/);
  });

  it("opens each case on the owner's words, then one line before and three results", () => {
    render(<ReferenzenPage />);
    for (const r of referenzen) {
      const f = fall(r.slug);
      const quote = f.querySelector("blockquote")!;
      expect(quote).toHaveTextContent(r.stimme.text);
      expect(quote.compareDocumentPosition(within(f).getByRole("heading", { level: 2 })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(within(f).getByRole("img", { name: r.name })).toBeInTheDocument();
      for (const s of [r.vorher, ...r.jetzt]) expect(within(f).getByText(s)).toBeInTheDocument();
    }
  });

  it("shows MDZ's number and the family tie beside the name (UWG)", () => {
    render(<ReferenzenPage />);
    const f = fall("mdz");
    expect(within(f).getByText(mdz.zahl!.wert)).toBeInTheDocument();
    expect(f.querySelector("figcaption")).toHaveTextContent(/MDZ Hausmeisterservice.*Betrieb meines Vaters/);
  });

  it("lists the Velp chain in order", () => {
    render(<ReferenzenPage />);
    const schritte = [...fall("velp").querySelectorAll("ol > li")].map((l) => l.textContent);
    expect(schritte).toHaveLength(5);
    expect(schritte[0]).toContain("HubSpot");
    expect(schritte[4]).toContain("ClickUp");
  });

  // The two doubts after two cases: "only two clients" and "what if it fails for me" (Ajdin 2026-12-02).
  it("puts Ajdin's own number and the guarantee right before the close", () => {
    render(<ReferenzenPage />);
    const zahl = screen.getByText(ERFAHRUNG.zahl);
    const garantie = screen.getByText(GARANTIE.titel);
    const zu = Node.DOCUMENT_POSITION_FOLLOWING;
    expect(fall("velp").compareDocumentPosition(zahl) & zu).toBeTruthy();
    expect(zahl.compareDocumentPosition(garantie) & zu).toBeTruthy();
    expect(garantie.compareDocumentPosition(screen.getByRole("heading", { name: "Fang mit einem an." })) & zu).toBeTruthy();
    expect(screen.getByRole("link", { name: GARANTIE.faqLink })).toHaveAttribute("href", "/faq#wie-funktioniert-die-garantie");
  });

  it("books the Erstgespräch and keeps the visitor's own source", () => {
    const { unmount } = render(<ReferenzenPage />);
    expect(screen.getByRole("link", { name: "Erstgespräch buchen" })).toHaveAttribute("href", "/kontakt?src=referenzen");
    expect(document.querySelector('a[href^="/vorlagen"]')).toBeNull();
    unmount();
    params.value = new URLSearchParams("src=linkedin");
    render(<ReferenzenPage />);
    expect(screen.getByRole("link", { name: "Erstgespräch buchen" })).toHaveAttribute("href", "/kontakt?src=linkedin");
  });

  it("shows Ajdin's business number beside the button, tappable", () => {
    render(<ReferenzenPage />);
    expect(screen.getByRole("link", { name: "+49 160 8525339" })).toHaveAttribute("href", "tel:+491608525339");
  });

  it("keeps its description in the search-snippet budget and the layout's share card", () => {
    expect(String(metadata.description).length).toBeLessThanOrEqual(170);
    expect(metadata.openGraph).toBeUndefined();
  });

  it("never names MDZ in the search and share snippet without the family tie", () => {
    // The description is also og:description (layout sets none), so it travels
    // off-page in every shared link (UWG §5).
    const desc = String(metadata.description);
    if (/MDZ/.test(desc)) expect(desc).toMatch(/Vater/);
  });
});
