import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import { BauplanPage } from "./BauplanPage";
import { bauplanPage } from "@/lib/bauplanPage";

it("shows the pain, the form and the five stations, in that order", () => {
  const { container } = render(<BauplanPage data={bauplanPage} form={<div data-testid="slot" />} />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/lebt von deinen Kunden/);
  expect([...container.querySelectorAll("section[id]")].map((s) => s.id)).toEqual(["schmerz", "pdf", "inhalt"]);
  expect(container.querySelectorAll("#schmerz li")).toHaveLength(6);
  // The PDF refers to them: "bei jeder steht, was von allein laufen kann und was bei dir bleibt".
  const stationen = [...container.querySelectorAll("#inhalt li")];
  expect(stationen.map((s) => s.querySelector("h3")?.textContent)).toEqual(["Angebot", "Onboarding", "Skripte", "Texte", "Projektdoku"]);
  for (const s of stationen) expect(s).toHaveTextContent(/Heute.+Mit dem Bauplan.+Bleibt bei dir.+/);
  expect(container.querySelector("#pdf")).toContainElement(screen.getByTestId("slot"));
});

// The coded page is a gift from an outreach mail: no ask. /vorlagen/agentur-bauplan passes the close as children.
it("asks for nothing on its own and shows a passed close last", () => {
  const { container } = render(<BauplanPage data={bauplanPage} />);
  expect(screen.queryAllByRole("link")).toEqual([]);
  expect(container).not.toHaveTextContent(/Erstgespräch/);
  render(<BauplanPage data={bauplanPage}><p>Schluss</p></BauplanPage>);
  expect(screen.getByText("Schluss")).toBeInTheDocument();
});
