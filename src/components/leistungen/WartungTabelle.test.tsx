import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { WartungTabelle } from "./WartungTabelle";
import { wartungTiers, wartungZeilen } from "@/lib/wartung";

describe("WartungTabelle", () => {
  it("compares the three tiers in one table: one row per detail, Ergebnis last", () => {
    const { container } = render(<WartungTabelle />);
    const table = container.querySelector("table")!;
    const cols = [...table.querySelectorAll("thead th[scope=col]")];
    expect(cols).toHaveLength(3);
    wartungTiers.forEach((t, i) => {
      expect(cols[i]).toHaveTextContent(t.name);
      expect(cols[i]).toHaveTextContent(t.motto);
    });
    expect(table).not.toHaveTextContent(/undefined|NaN/);
    const rows = [...table.querySelectorAll("tbody tr")];
    expect(rows.map((r) => r.querySelector("th[scope=row]")?.textContent)).toEqual(wartungZeilen.map((z) => z.label));
    rows.forEach((r, i) => {
      const cells = [...r.querySelectorAll("td")];
      cells.forEach((c, j) => {
        const items = wartungTiers[j].zeilen[wartungZeilen[i].id];
        // Ergebnis is the highlighted row: headline plus sentence, no bullets.
        if (wartungZeilen[i].id === "ergebnis") {
          expect(r).toHaveAttribute("data-ergebnis");
          expect(c.querySelector("li")).toBeNull();
          expect([...c.querySelectorAll("p")].map((p) => p.textContent)).toEqual(items);
        }
        // Several lines read as bullets; a single line stays plain text.
        else if (items.length > 1) expect([...c.querySelectorAll("li")].map((li) => li.textContent)).toEqual(items);
        else {
          expect(c.querySelector("li")).toBeNull();
          expect(c.textContent).toBe(items[0]);
        }
      });
    });
  });

  // The columns are too tight on a tablet: the table only from lg, cards below.
  it("shows the table from lg up and cards below", () => {
    const { container } = render(<WartungTabelle />);
    const tableWrap = container.querySelector("table")!.parentElement!;
    expect(tableWrap).toHaveClass("hidden", "lg:block");
    expect(container.querySelector("[data-wartung-karte]")!.parentElement).toHaveClass("lg:hidden");
  });

  it("stacks the same tiers as cards for small screens", () => {
    const { container } = render(<WartungTabelle />);
    const cards = container.querySelectorAll("[data-wartung-karte]");
    expect(cards).toHaveLength(3);
    wartungTiers.forEach((t, i) => {
      expect(cards[i]).toHaveTextContent(t.name);
      expect(cards[i]).toHaveTextContent(t.motto);
      for (const z of wartungZeilen) for (const item of t.zeilen[z.id]) expect(cards[i]).toHaveTextContent(item);
      expect(cards[i].querySelector("[data-ergebnis] li")).toBeNull();
    });
    expect(cards[2].querySelector("[data-ergebnis]")).toHaveTextContent(wartungTiers[2].grenze!);
  });

  // Ajdin 2026-11-12: no tier is pushed.
  it("marks no tier as the suggested one", () => {
    const { container } = render(<WartungTabelle />);
    expect(container.querySelector("table .bg-sonnenlicht, table .border-vrelo-petrol, table .bg-vrelo-petrol")).toBeNull();
    const klassen = [...container.querySelectorAll("[data-wartung-karte]")].map((k) => k.className);
    expect(new Set(klassen).size).toBe(1);
  });
});
