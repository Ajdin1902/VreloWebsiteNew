import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { NavMenu } from "./NavMenu";
import { navEntries, isMenu, type NavMenuEntry } from "@/lib/nav";

const entry = (label: string) => navEntries.find((e): e is NavMenuEntry => isMenu(e) && e.label === label)!;
const leistungenEntry = entry("Leistungen");
const gutZuWissenEntry = entry("Gut zu wissen");
const LeistungenMenu = ({ pathname }: { pathname: string | null }) => <NavMenu menu={leistungenEntry} pathname={pathname} />;

const toggle = () => screen.getByRole("button", { name: "Leistungen-Menü" });

describe("NavMenu: Leistungen", () => {
  it("keeps Leistungen a link to the hub and the panel closed by default", () => {
    render(<LeistungenMenu pathname="/" />);
    expect(screen.getByRole("link", { name: "Leistungen" })).toHaveAttribute("href", "/leistungen");
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: /KI-Assistenten/ })).toBeNull();
  });

  it("opens on click with the three services", () => {
    render(<LeistungenMenu pathname="/" />);
    fireEvent.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /^KI-Assistenten/ })).toHaveAttribute("href", "/leistungen/ki-agenten");
    expect(document.querySelectorAll("#leistungen-menu a")).toHaveLength(3);
  });

  it("closes on Escape and returns focus to the toggle", () => {
    render(<LeistungenMenu pathname="/" />);
    fireEvent.click(toggle());
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(toggle()).toHaveFocus();
  });

  it("closes on a click outside and when focus leaves", () => {
    render(
      <div>
        <LeistungenMenu pathname="/" />
        <button type="button">draußen</button>
      </div>,
    );
    fireEvent.click(toggle());
    fireEvent.mouseDown(screen.getByRole("button", { name: "draußen" }));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle());
    fireEvent.focusIn(screen.getByRole("button", { name: "draußen" }));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });

  it("marks the current subpage and highlights the section", () => {
    render(<LeistungenMenu pathname="/leistungen/betreuung" />);
    expect(screen.getByRole("link", { name: "Leistungen" })).toHaveClass("text-vrelo-petrol");
    fireEvent.click(toggle());
    expect(screen.getByRole("link", { name: /^Betreuung & Wartung/ })).toHaveAttribute("aria-current", "page");
  });

  // Review 2026-12-21: a path that only starts with the same letters is another section.
  it("does not highlight the section for a path that merely shares its prefix", () => {
    render(<LeistungenMenu pathname="/leistungenx" />);
    expect(screen.getByRole("link", { name: "Leistungen" })).not.toHaveClass("text-vrelo-petrol");
  });

  it("closes when the route changes (Header persists across navigation)", () => {
    const { rerender } = render(<LeistungenMenu pathname="/" />);
    fireEvent.click(toggle());
    rerender(<LeistungenMenu pathname="/leistungen" />);
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when the hub label itself is clicked", () => {
    render(<LeistungenMenu pathname="/" />);
    fireEvent.click(toggle());
    fireEvent.click(screen.getByRole("link", { name: "Leistungen" }));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });
});

const gzw = () => screen.getByRole("button", { name: "Gut zu wissen" });

describe("NavMenu: Gut zu wissen", () => {
  it("opens from its label, no hub link", () => {
    render(<NavMenu menu={gutZuWissenEntry} pathname="/" />);
    expect(screen.queryByRole("link", { name: "Gut zu wissen" })).toBeNull();
    expect(gzw()).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(gzw());
    expect(gzw()).toHaveAttribute("aria-expanded", "true");
    expect(document.querySelectorAll("#gut-zu-wissen-menu a")).toHaveLength(3);
    expect(screen.getByRole("link", { name: /^So arbeite ich/ })).toHaveAttribute("href", "/so-arbeite-ich");
  });

  it("highlights the section on an article, a Bauplan and the new page", () => {
    for (const p of ["/ratgeber/was-ist-ein-ki-agent", "/vorlagen/shk-bauplan", "/so-arbeite-ich"]) {
      const { unmount } = render(<NavMenu menu={gutZuWissenEntry} pathname={p} />);
      expect(gzw()).toHaveClass("text-vrelo-petrol");
      unmount();
    }
    render(<NavMenu menu={gutZuWissenEntry} pathname="/faq" />);
    expect(gzw()).not.toHaveClass("text-vrelo-petrol");
  });

  it("closes on Escape and returns focus to the label", () => {
    render(<NavMenu menu={gutZuWissenEntry} pathname="/" />);
    fireEvent.click(gzw());
    fireEvent.keyDown(document, { key: "Escape" });
    expect(gzw()).toHaveAttribute("aria-expanded", "false");
    expect(gzw()).toHaveFocus();
  });
});
