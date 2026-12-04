import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Result } from "./Result";
import { RESULT_UI, resultCopy, type ProzessCheckAnswers } from "@/lib/prozessCheck";
import { KARTE } from "@/lib/karte";
import { FORM_UI } from "@/lib/vorabFahrplan/blocks";

const action = vi.hoisted(() => vi.fn(async (): Promise<unknown> => ({ status: "ok", recherche: false })));
let query = "";
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(query) }));
vi.mock("@/app/prozess-check/actions", () => ({ submitVorabFahrplan: action }));

const answers: ProzessCheckAnswers = {
  bereiche: ["anfragen", "rechnungen", "daten"],
  stunden: { anfragen: 3, rechnungen: 5, daten: 1 },
  kanaele: ["mail"],
  menge: "5bis20",
  wer: "ich",
  programmeChips: ["Outlook", "Excel"],
  programmeText: "",
  arbeitstag: "",
  arbeitsort: "buero",
  branche: "handwerk",
  team: "6bis20",
  nervt: "rechnungen",
  abende: "staendig",
  versucht: "toolBrach",
};

describe("Result", () => {
  it("shows hours, the top-area profile, the sample, the form with consent and the Erstgespräch when fitting", () => {
    const { container } = render(<Result answers={answers} copy={resultCopy(answers)} research={false} />);
    expect(screen.getByText(/9 Stunden/)).toBeInTheDocument();
    // "Rechnungen, Belege ..." appears twice by design here: once as the top
    // area's own label, once in the "nervt" line, since the visitor's pick
    // happens to be the top area too. Assert presence, not uniqueness.
    expect(screen.getAllByText(/Rechnungen, Belege/).length).toBeGreaterThan(0);
    for (const name of ["Name", "Firma", "E-Mail", "Telefon"]) expect(screen.getByRole("textbox", { name })).toBeInTheDocument();
    expect(screen.getByText(FORM_UI.consentAnruf)).toBeInTheDocument();
    // Without research the form must not promise a KI (C1).
    expect(container.textContent).not.toMatch(/\bKI\b|recherchiert/);
    expect(screen.getByRole("checkbox", { name: FORM_UI.checkbox })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: RESULT_UI.beispiel.alt })).toBeInTheDocument();
    expect(screen.getByText(/^Beispiel für einen erfundenen Betrieb/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Erstgespräch buchen" })).toHaveAttribute("href", "/kontakt?src=prozess-check");
    expect(container.querySelector('a[href^="tel:"]')).toHaveTextContent(KARTE.phone);
    // Every answer travels as hidden inputs, one per list entry.
    expect(container.querySelectorAll('input[type="hidden"][name="programmeChips"]')).toHaveLength(2);
    expect(container.querySelectorAll('input[type="hidden"][name="bereiche"]')).toHaveLength(3);
    expect(container.querySelector('input[name="h_rechnungen"]')).toHaveValue("5");
    // Honeypot: not called `website`, which password managers may autofill (M1).
    expect(container.querySelector('input[name="website"]')).toBeNull();
    expect(container.querySelector('input[name="hp_url"]')).toHaveAttribute("tabindex", "-1");
  });

  it("books the Erstgespräch with the source the visitor came from", () => {
    query = "src=brief-handwerk";
    render(<Result answers={answers} copy={resultCopy(answers)} source="brief-handwerk" research={false} />);
    expect(screen.getByRole("link", { name: "Erstgespräch buchen" })).toHaveAttribute("href", "/kontakt?src=brief-handwerk");
    query = "";
  });

  it("zero hours: no form, the exit text is unchanged", () => {
    const zero: ProzessCheckAnswers = { ...answers, stunden: { anfragen: 0, rechnungen: 0, daten: 0 } };
    render(<Result answers={zero} copy={resultCopy(zero)} research={false} />);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Erstgespräch buchen" })).not.toBeInTheDocument();
    expect(screen.getByText(RESULT_UI.exitLead)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Quelle/ })).toBeInTheDocument();
  });

  it("moves focus to the result heading when it appears", () => {
    render(<Result answers={answers} copy={resultCopy(answers)} research={false} />);
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: RESULT_UI.resultLabel }));
  });
});

describe("Result with research", () => {
  it("shows the KI sentence only when research is on", () => {
    render(<Result answers={answers} copy={resultCopy(answers)} research />);
    expect(screen.getByText(FORM_UI.consentKi)).toBeInTheDocument();
    expect(screen.getByText(FORM_UI.consentAnruf)).toBeInTheDocument();
  });

  it.each([
    [true, "pc-call-ki-2026-11-24"],
    [false, "pc-call-2026-11-24"],
  ])("posts the consent version it rendered (research %s)", (research, version) => {
    const { container } = render(<Result answers={answers} copy={resultCopy(answers)} research={research} />);
    expect(container.querySelector('input[type="hidden"][name="consentVersion"]')).toHaveValue(version);
  });

  it.each([
    [true, RESULT_UI.successRecherche],
    [false, RESULT_UI.success],
  ])("after submit (recherche %s) shows the matching success text and drops the invitation", async (recherche, text) => {
    action.mockResolvedValueOnce({ status: "ok", recherche });
    render(<Result answers={answers} copy={resultCopy(answers)} research />);
    expect(screen.getByText(RESULT_UI.formTitle)).toBeInTheDocument();
    fireEvent.submit(screen.getByRole("button", { name: "Vorab-Fahrplan schicken" }).closest("form")!);
    expect(await screen.findByRole("status")).toHaveTextContent(text);
    expect(screen.queryByText(RESULT_UI.formTitle)).not.toBeInTheDocument();
    expect(screen.queryByRole("img", { name: RESULT_UI.beispiel.alt })).not.toBeInTheDocument();
    for (const t of [...RESULT_UI.danach, RESULT_UI.spam]) expect(screen.getByText(t)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Erstgespräch buchen" })).toBeInTheDocument();
  });
});
