import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Header } from "./Header";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ usePathname: () => "/leistungen", useSearchParams: () => params.value }));
beforeEach(() => {
  params.value = new URLSearchParams();
});

describe("Header", () => {
  it("renders the brand lockup wordmark", () => {
    render(<Header />);
    expect(screen.getAllByText("Vrelo").length).toBeGreaterThanOrEqual(1);
  });

  it("marks the current route as active (aria-current)", () => {
    render(<Header />);
    const active = screen.getByRole("link", { name: "Leistungen" });
    expect(active).toHaveAttribute("aria-current", "page");
  });

  it("includes the mobile menu trigger", () => {
    render(<Header />);
    expect(screen.getByRole("button", { name: /menü öffnen/i })).toBeInTheDocument();
  });

  // Ajdin 2026-12-02: the header books the Erstgespräch, the Vorlagen moved into the menu.
  it("books the Erstgespräch from the desktop button", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Erstgespräch buchen" })).toHaveAttribute("href", "/kontakt?src=header");
    // Ajdin 2026-12-21: the Vorlagen sit in the Gut zu wissen menu.
    fireEvent.click(screen.getByRole("button", { name: "Gut zu wissen" }));
    expect(screen.getByRole("link", { name: /^Vorlagen/ })).toHaveAttribute("href", "/vorlagen");
  });

  it("keeps a LinkedIn visitor's own source on both buttons", () => {
    params.value = new URLSearchParams("src=linkedin");
    render(<Header />);
    for (const name of ["Erstgespräch buchen", "Erstgespräch"]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", "/kontakt?src=linkedin");
    }
  });

  it("keeps a compact booking button reachable on mobile (one tap, outside the drawer)", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Erstgespräch" })).toHaveAttribute("href", "/kontakt?src=header");
    expect(screen.getByRole("link", { name: "Erstgespräch" })).toHaveClass("whitespace-nowrap");
  });

  it("keeps Kontakt in the nav as the path to a call", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Kontakt" })).toHaveAttribute("href", "/kontakt");
  });
});
