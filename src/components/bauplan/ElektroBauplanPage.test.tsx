import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import { ElektroBauplanPage } from "./ElektroBauplanPage";
import { elektroBauplanPage } from "@/lib/elektroBauplanPage";

it("renders pain, form, value and offer in that order, the offer last", () => {
  const { container } = render(<ElektroBauplanPage data={elektroBauplanPage} form={<div data-testid="slot" />} />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Mehr Büro als Baustelle?");
  expect([...container.querySelectorAll("section[id]")].map((s) => s.id)).toEqual(["schmerz", "pdf", "inhalt", "angebot"]);
  expect(container.querySelector("#pdf")).toContainElement(screen.getByTestId("slot"));
  expect(container.querySelectorAll("#inhalt li")).toHaveLength(4);
  expect(screen.getByRole("heading", { name: elektroBauplanPage.loesung.heading })).toBeInTheDocument();
});

it("shows the offer with its four steps, the guarantee and the booking button", () => {
  const { container } = render(<ElektroBauplanPage data={elektroBauplanPage} />);
  const angebot = container.querySelector("#angebot")!;
  expect(angebot.querySelector("h2")).toHaveTextContent(elektroBauplanPage.angebot.heading);
  const beweis = screen.getByTestId("angebot-beweis");
  expect(beweis).toHaveTextContent(elektroBauplanPage.angebot.beweis);
  expect(angebot.querySelector("h2")!.nextElementSibling).toBe(beweis);
  expect(angebot.querySelectorAll("ol > li")).toHaveLength(4);
  expect(angebot).toHaveTextContent(elektroBauplanPage.angebot.garantie.text);
  const knappheit = screen.getByText(elektroBauplanPage.angebot.knappheit);
  expect(knappheit.compareDocumentPosition(screen.getByText(elektroBauplanPage.angebot.frage)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  const cta = screen.getByRole("link", { name: "30 Minuten Gespräch buchen" });
  expect(angebot).toContainElement(cta);
  expect(cta).toHaveAttribute("href", "/kontakt?src=bauplan-elektro");
});
