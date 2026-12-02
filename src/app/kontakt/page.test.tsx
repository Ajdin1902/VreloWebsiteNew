import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));
vi.mock("@/components/kontakt/ContactForm", () => ({ ContactForm: () => <form aria-label="Kontaktformular" /> }));
vi.mock("@/lib/contact", () => ({ isContactConfigured: () => true, contactTo: () => "", calLink: () => "x/y" }));

import KontaktPage from "./page";
import { KONTAKT } from "@/lib/kontakt";
import { HOME } from "@/lib/home";
import { findCopyIssues } from "@/lib/ratgeberCopy";

const nach = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

// The homepage's look (Ajdin 2026-12-02). Every call button lands here: booking first, then phone and mail, then the form.
describe("/kontakt", () => {
  it("puts booking before the phone number and the form", () => {
    const { container } = render(<KontaktPage />);
    const h1 = screen.getByRole("heading", { level: 1, name: KONTAKT.titel });
    const termin = screen.getByRole("button", { name: "Termin anzeigen" });
    const tel = screen.getByRole("link", { name: "+49 160 8525339" });
    const form = screen.getByRole("form", { name: "Kontaktformular" });
    expect(nach(h1, termin) && nach(termin, tel) && nach(tel, form)).toBe(true);
    expect(container.innerHTML).not.toMatch(/images\/(bg-|kontakt-banner)/);
  });

  it("calls the talk what the button called it and promises the same", () => {
    const { container } = render(<KontaktPage />);
    expect(screen.getByText("Erstgespräch")).toBeInTheDocument();
    expect(KONTAKT.termin.titel).toBe(HOME.hero.zusage);
    expect(container).not.toHaveTextContent("Kennenlern");
  });

  it("links the phone number and the public address", () => {
    render(<KontaktPage />);
    expect(screen.getByRole("link", { name: "+49 160 8525339" })).toHaveAttribute("href", "tel:+491608525339");
    expect(screen.getByRole("link", { name: "kontakt@vrelo-ki.de" })).toHaveAttribute("href", "mailto:kontakt@vrelo-ki.de");
  });

  // Ajdin 2026-11-23: neither the Prozess-Check hint nor the scheduler's prompt heading.
  it("drops the Prozess-Check hint and the „Lieber direkt sprechen?“ heading", () => {
    const { container } = render(<KontaktPage />);
    expect(container).not.toHaveTextContent("Noch unsicher");
    expect(container).not.toHaveTextContent("Lieber direkt sprechen");
  });

  it("passes the copy guards", () => {
    const texte = [KONTAKT.titel, KONTAKT.text, KONTAKT.termin.titel, ...KONTAKT.termin.punkte, KONTAKT.direkt.text];
    for (const s of texte) expect(findCopyIssues(s), s).toEqual([]);
  });
});
