import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProzessCheck } from "./ProzessCheck";
import { AREA_LABEL, SCHRITTE, WIZARD_UI } from "@/lib/prozessCheck";

// The result form posts to a server action; stub it so the wizard test stays a unit.
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams("") }));
vi.mock("@/app/prozess-check/actions", () => ({ submitVorabFahrplan: vi.fn() }));

const click = (name: string | RegExp, role = "button") => fireEvent.click(screen.getByRole(role, { name }));
const pick = (...ids: (keyof typeof AREA_LABEL)[]) => ids.forEach((id) => click(AREA_LABEL[id], "checkbox"));

function startAndPick(...ids: (keyof typeof AREA_LABEL)[]) {
  pick(...ids);
  click("Weiter");
}

/** From the Aufgabe screen to the end, without the optional text and website. */
function finishFromAufgabe() {
  click("Mail", "checkbox");
  click("Bis 5", "radio");
  click("Ich selbst", "radio");
  click("Weiter"); // aufgabe
  click("Weiter"); // programme
  click("Nein", "radio");
  click("Noch nichts", "radio");
  click("Weiter"); // tag
  click("Handwerk", "radio");
  click("Ich allein", "radio");
  click("Im Büro", "radio");
  click("Weiter"); // betrieb
}

describe("ProzessCheck wizard", () => {
  it("opens on the first question, without a start screen", () => {
    render(<ProzessCheck research={false} />);
    expect(screen.getByText("Wo möchtest du Hilfe?")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(`Schritt 1 von ${SCHRITTE}`);
  });

  it("keeps the focus on load and moves it into the next screen after Weiter", () => {
    render(<ProzessCheck research={false} />);
    expect(document.activeElement).toBe(document.body);
    pick("anfragen");
    click("Weiter");
    expect(document.activeElement).toContainElement(screen.getByText("Wo geht deine Zeit hin?"));
    expect(document.activeElement).not.toBe(document.body);
  });

  it("disables Weiter until an area is picked", () => {
    render(<ProzessCheck research={false} />);
      expect(screen.getByRole("button", { name: "Weiter" })).toBeDisabled();
    pick("anfragen");
    expect(screen.getByRole("button", { name: "Weiter" })).toBeEnabled();
  });

  it("asks hours only for picked areas", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen", "rechnungen");
    expect(screen.getAllByRole("slider")).toHaveLength(2);
  });

  it("progress counts the conditional step", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen");
    expect(screen.getByRole("status")).toHaveTextContent(`Schritt 2 von ${SCHRITTE - 1}`);
  });

  it("dropping an area drops its hours and nervt", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen", "rechnungen");
    fireEvent.change(screen.getByLabelText(AREA_LABEL.anfragen), { target: { value: "4" } });
    fireEvent.change(screen.getByLabelText(AREA_LABEL.rechnungen), { target: { value: "6" } });
    click("Weiter");
    click(AREA_LABEL.rechnungen); // nervt = rechnungen
    // back: aufgabe -> nervt -> stunden -> bereiche
    click("← Zurück");
    click("← Zurück");
    click("← Zurück");
    pick("rechnungen"); // unpick
    click("Weiter");
    click("Weiter"); // hours of the single area (anfragen, kept at 4)
    finishFromAufgabe();
    expect(screen.queryByText(/Rechnungen, Belege/)).not.toBeInTheDocument();
    expect(screen.getByText(/4 Stunden pro Woche/)).toBeInTheDocument();
    // nervt was set to the single remaining area
    expect(screen.getAllByText(/Anfragen beantworten/).length).toBeGreaterThan(0);
  });

  it("the nervt step shows exactly the picked areas", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen", "rechnungen");
    click("Weiter"); // hours
    expect(screen.getByText("Was nervt am meisten?")).toBeInTheDocument();
    const labels = Object.values(AREA_LABEL);
    const shown = screen.getAllByRole("button").map((b) => b.textContent).filter((t) => labels.includes(t ?? ""));
    expect(shown).toEqual([AREA_LABEL.anfragen, AREA_LABEL.rechnungen]);
  });

  it("asks nervt again when it was dropped and two areas remain", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen", "rechnungen");
    click("Weiter");
    click(AREA_LABEL.rechnungen);
    click("← Zurück");
    click("← Zurück");
    click("← Zurück");
    pick("rechnungen", "daten"); // unpick rechnungen, add daten
    click("Weiter");
    click("Weiter");
    expect(screen.getByText("Was nervt am meisten?")).toBeInTheDocument();
  });

  // Ajdin 2026-12-04: several short questions share a screen; only text and website may stay empty.
  it("asks his day and his business on one screen each and says when an answer is missing", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen");
    click("Weiter"); // hours
    click("Mail", "checkbox");
    click("Bis 5", "radio");
    click("Ich selbst", "radio");
    click("Weiter");
    click("Weiter");
    expect(screen.getByRole("heading", { name: "Wie läuft dein Tag?" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Dein Arbeitstag" })).toBeInTheDocument();
    click("Nein", "radio");
    expect(screen.getByRole("button", { name: "Weiter" })).toBeDisabled();
    expect(screen.getByText(WIZARD_UI.fehlt)).toBeInTheDocument();
    click("Noch nichts", "radio");
    expect(screen.queryByText(WIZARD_UI.fehlt)).not.toBeInTheDocument();
    click("Weiter");
    expect(screen.getByRole("heading", { name: "Dein Betrieb" })).toBeInTheDocument();
    expect(screen.getAllByRole("radiogroup")).toHaveLength(3);
    expect(screen.getByRole("textbox", { name: "Deine Website" })).toBeInTheDocument();
  });

  it("carries every answer of the shared screens into the form and keeps them on the way back", () => {
    const { container } = render(<ProzessCheck research={false} />);
    startAndPick("anfragen");
    fireEvent.change(screen.getByLabelText(AREA_LABEL.anfragen), { target: { value: "4" } });
    click("Weiter");
    click("Mail", "checkbox");
    click("Bis 5", "radio");
    click("Ich selbst", "radio");
    click("Weiter");
    click("Weiter");
    click("Ab und zu", "radio");
    click("Freelancer oder Agentur beauftragt", "radio");
    fireEvent.change(screen.getByRole("textbox", { name: "Dein Arbeitstag" }), { target: { value: " Baustelle, abends Büro " } });
    click("Weiter");
    click(WIZARD_UI.back);
    expect(screen.getByRole("radio", { name: "Ab und zu" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("textbox", { name: "Dein Arbeitstag" })).toHaveValue("Baustelle, abends Büro");
    click("Weiter");
    click("Handel", "radio");
    click("6 bis 20", "radio");
    click("Beides", "radio");
    fireEvent.change(screen.getByRole("textbox", { name: "Deine Website" }), { target: { value: "https://muster.de" } });
    click("Weiter");
    const feld = (n: string) => container.querySelector<HTMLInputElement>(`input[type="hidden"][name="${n}"]`)?.value;
    expect(Object.fromEntries(["abende", "versucht", "arbeitstag", "branche", "team", "arbeitsort", "webseite"].map((n) => [n, feld(n)]))).toEqual({
      abende: "abundzu",
      versucht: "beauftragt",
      arbeitstag: "Baustelle, abends Büro",
      branche: "handel",
      team: "6bis20",
      arbeitsort: "beides",
      webseite: "https://muster.de",
    });
  });

  it("moves focus to the result heading after the last step", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen");
    fireEvent.change(screen.getByLabelText(AREA_LABEL.anfragen), { target: { value: "4" } });
    click("Weiter");
    finishFromAufgabe();
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Dein Ergebnis" }));
  });

  it("one area at zero hours ends on the honest exit without a form", () => {
    render(<ProzessCheck research={false} />);
    startAndPick("anfragen");
    click("Weiter"); // hours stay 0
    finishFromAufgabe();
    expect(screen.getByText(/gerade noch nicht nötig/i)).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});
