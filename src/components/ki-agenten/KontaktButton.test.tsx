import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

const params = { value: new URLSearchParams() };
vi.mock("next/navigation", () => ({ useSearchParams: () => params.value }));

import { KontaktButton } from "./KontaktButton";

// A visitor from a LinkedIn post or the film books with their own source (spec 2026-12-01).
describe("KontaktButton", () => {
  it("books with the page's source when the visit has none", () => {
    params.value = new URLSearchParams();
    render(<KontaktButton src="agenten" />);
    const link = screen.getByRole("link", { name: /Erstgespräch buchen/ });
    expect(link).toHaveAttribute("href", "/kontakt?src=agenten");
  });

  it("passes the visitor's source on", () => {
    params.value = new URLSearchParams("src=linkedin");
    render(<KontaktButton src="agenten" />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/kontakt?src=linkedin");
  });

  it("falls back to the page's source on a junk value", () => {
    params.value = new URLSearchParams("src=%3Cx%20y%3E");
    render(<KontaktButton src="agenten" />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/kontakt?src=agenten");
  });
});
