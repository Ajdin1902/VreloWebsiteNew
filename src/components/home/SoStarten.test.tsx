import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import { SoStarten } from "./SoStarten";
import { GARANTIE } from "@/lib/garantie";

// Ajdin 2026-12-21: every guarantee card links to the page that explains it.
describe("SoStarten", () => {
  it("links the guarantee to So arbeite ich", () => {
    render(<SoStarten />);
    expect(screen.getByRole("link", { name: GARANTIE.faqLink })).toHaveAttribute("href", "/so-arbeite-ich#garantie");
  });
});
