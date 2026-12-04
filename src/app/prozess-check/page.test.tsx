import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ProzessCheckPage, { metadata } from "./page";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams("") }));

describe("/prozess-check", () => {
  it("keeps the question headline", () => {
    render(<ProzessCheckPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Wie viel Zeit frisst der Kleinkram bei dir?" })).toBeInTheDocument();
  });

  it("opens on the first question, without a picture or a start button", () => {
    const { container } = render(<ProzessCheckPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Wo möchtest du Hilfe?" })).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
    expect(screen.queryByRole("button", { name: /Los geht/ })).not.toBeInTheDocument();
  });

  it("says its real length, that the result comes at once and the Vorab-Fahrplan free by mail", () => {
    render(<ProzessCheckPage />);
    expect(screen.getByText("Sieben kurze Schritte. Dein Ergebnis siehst du sofort, den Vorab-Fahrplan bekommst du kostenlos per Mail.")).toBeInTheDocument();
    expect(String(metadata.description)).toContain("Vorab-Fahrplan als PDF per Mail");
  });
});
