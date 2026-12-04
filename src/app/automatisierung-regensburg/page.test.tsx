import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RegensburgPage, { metadata } from "./page";
import { REGENSBURG } from "@/lib/regensburg";
import { canonical } from "@/lib/site";

describe("/automatisierung-regensburg", () => {
  it("sets title, description and canonical only (layout keeps the share card)", () => {
    expect(metadata.title).toBe(REGENSBURG.meta.title);
    expect(metadata.description).toBe(REGENSBURG.meta.description);
    expect(metadata.alternates?.canonical).toBe(canonical("/automatisierung-regensburg"));
    expect(metadata.openGraph).toBeUndefined();
  });

  it("renders the hero title as the one H1 and every block heading", () => {
    render(<RegensburgPage />);
    expect(screen.getByRole("heading", { level: 1, name: REGENSBURG.hero.title })).toBeInTheDocument();
    for (const b of [REGENSBURG.naehe, REGENSBURG.bauen, REGENSBURG.referenzen])
      expect(screen.getByRole("heading", { level: 2, name: b.heading })).toBeInTheDocument();
  });

  it("books the Erstgespräch and nothing leads to the Vorlagen", () => {
    const { container } = render(<RegensburgPage />);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.filter((h) => h === "/kontakt?src=regensburg")).toHaveLength(2);
    expect(hrefs.some((h) => h?.startsWith("/vorlagen"))).toBe(false);
  });

  it("names MDZ only with the family tie (UWG §5)", () => {
    render(<RegensburgPage />);
    for (const e of screen.getAllByText(/MDZ/)) expect(e).toHaveTextContent("Betrieb meines Vaters");
  });

  it("links the references", () => {
    render(<RegensburgPage />);
    expect(screen.getByRole("link", { name: "Zu den Referenzen" })).toHaveAttribute("href", "/referenzen");
  });
});
