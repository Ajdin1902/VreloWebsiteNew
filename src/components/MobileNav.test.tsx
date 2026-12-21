import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MobileNav } from "./MobileNav";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

afterEach(cleanup);

describe("MobileNav", () => {
  it("is closed initially: trigger shows aria-expanded=false and no dialog", () => {
    render(<MobileNav />);
    expect(screen.getByRole("button", { name: /menü öffnen/i })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("takes no focus on page load and gives it back to the trigger after closing", () => {
    render(<MobileNav />);
    const trigger = screen.getByRole("button", { name: /menü öffnen/i });
    expect(trigger).not.toHaveFocus();
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveFocus();
  });

  it("opens on trigger click and shows the nav links", () => {
    render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Leistungen" })).toBeInTheDocument();
  });

  it("closes on Escape and restores aria-expanded", () => {
    render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: /menü öffnen/i })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("closes when a nav link is activated", () => {
    render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    fireEvent.click(screen.getByRole("link", { name: "FAQ" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("portals the drawer to document.body (escapes the header's containing block)", () => {
    // The header uses backdrop-blur, which makes it a containing block for
    // fixed-position descendants — the drawer must portal out of the component
    // subtree so `fixed inset-0` covers the viewport with a solid background.
    const { container } = render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    const dialog = screen.getByRole("dialog");
    expect(container.contains(dialog)).toBe(false);
    expect(document.body.contains(dialog)).toBe(true);
  });

  it("books the Erstgespräch at the bottom of the open drawer and closes it", () => {
    render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    const link = screen.getByRole("link", { name: "Erstgespräch buchen" });
    expect(link).toHaveAttribute("href", "/kontakt?src=header");
    fireEvent.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("lists the Leistungen subpages under Leistungen in the drawer", () => {
    render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    expect(screen.getByRole("link", { name: "KI-Assistenten" })).toHaveAttribute("href", "/leistungen/ki-agenten");
    expect(screen.getByRole("link", { name: "Betreuung & Wartung" })).toHaveAttribute("href", "/leistungen/betreuung");
  });

  // Ajdin 2026-12-21: Gut zu wissen has no page of its own, so in the drawer it is a label, not a dead link.
  it("shows Gut zu wissen as a label with its three pages", () => {
    render(<MobileNav />);
    fireEvent.click(screen.getByRole("button", { name: /menü öffnen/i }));
    expect(screen.getByText("Gut zu wissen")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Gut zu wissen" })).toBeNull();
    // Review 2026-12-21: styled as a group heading, not like the links, and it names its list.
    expect(screen.getByText("Gut zu wissen")).toHaveClass("uppercase");
    const liste = screen.getByRole("list", { name: "Gut zu wissen" });
    expect(liste).toContainElement(screen.getByRole("link", { name: "So arbeite ich" }));
    expect(screen.getByRole("link", { name: "So arbeite ich" })).toHaveAttribute("href", "/so-arbeite-ich");
    expect(screen.getByRole("link", { name: "Vorlagen" })).toHaveAttribute("href", "/vorlagen");
    expect(screen.getByRole("link", { name: "Ratgeber" })).toHaveAttribute("href", "/ratgeber");
  });
});
