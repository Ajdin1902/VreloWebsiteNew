import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FaqAccordion } from "./FaqAccordion";
import type { FaqGroup } from "@/lib/faq";

const groups: FaqGroup[] = [
  { theme: "Eins", entries: [{ question: "Frage A?", answer: ["Antwort A"] }, { question: "Frage B?", answer: ["Antwort B"] }] },
  { theme: "Zwei", entries: [{ question: "Frage C?", answer: ["Antwort C"] }] },
  { theme: "Drei", entries: [{ question: "Frage D?", answer: ["Antwort D"] }] },
];

describe("FaqAccordion", () => {
  it("renders each group as a card with its questions as details elements", () => {
    const { container } = render(<FaqAccordion groups={groups} />);
    const karten = [...container.querySelectorAll("section")];
    expect(karten.map((k) => k.querySelector("h2")!.textContent)).toEqual(["Eins", "Zwei", "Drei"]);
    expect(karten.map((k) => k.querySelectorAll("details").length)).toEqual([2, 1, 1]);
    expect(screen.getByText("Antwort D")).toBeInTheDocument();
  });

  // Other pages link to /faq#<anchor>.
  it("gives every question its anchor", () => {
    const { container } = render(<FaqAccordion groups={groups} />);
    expect([...container.querySelectorAll("details")].map((d) => d.id)).toEqual(["frage-a", "frage-b", "frage-c", "frage-d"]);
  });

  it("uses the light text on the dark card only", () => {
    const { container } = render(<FaqAccordion groups={groups} />);
    expect([...container.querySelectorAll("section")].map((k) => k.querySelector("summary")!.classList.contains("text-papier"))).toEqual([false, false, true]);
  });
});
