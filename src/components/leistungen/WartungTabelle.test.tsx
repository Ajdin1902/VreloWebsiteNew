import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { WartungTabelle } from "./WartungTabelle";
import { wartungTiers, wartungZeilen, wartungPreis, WARTUNG_PREIS_ZUSATZ, WARTUNG_PREIS_LABEL } from "@/lib/wartung";

describe("WartungTabelle", () => {
  // Ajdin 2026-11-12: four tiers, prices back in the last row, Partner on request.
  it("compares the four tiers in one table: one row per detail, prices in the last row", () => {
    const { container } = render(<WartungTabelle />);
    const table = container.querySelector("table")!;
    const cols = [...table.querySelectorAll("thead th[scope=col]")];
    expect(cols).toHaveLength(4);
    wartungTiers.forEach((t, i) => {
      expect(cols[i]).toHaveTextContent(t.name);
      expect(cols[i]).toHaveTextContent(t.motto);
      expect(cols[i]).not.toHaveTextContent(wartungPreis(t));
    });
    const preisRow = table.querySelector("tbody tr:last-child")!;
    expect(preisRow).toHaveAttribute("data-preis");
    expect(preisRow.previousElementSibling).toHaveAttribute("data-ergebnis");
    expect(preisRow.querySelector("th[scope=row]")).toHaveTextContent(WARTUNG_PREIS_LABEL);
    const zellen = [...preisRow.querySelectorAll("td")];
    expect(zellen.map((z) => z.querySelector("[data-betrag]")?.textContent)).toEqual(["95 €", "249 €", "945 €", "Auf Anfrage"]);
    zellen.slice(0, 3).forEach((z) => expect(z).toHaveTextContent(WARTUNG_PREIS_ZUSATZ));
    expect(zellen[3]).not.toHaveTextContent(WARTUNG_PREIS_ZUSATZ);
    expect(zellen[3]).toHaveTextContent(wartungTiers[3].grenze!);
    expect(table).not.toHaveTextContent(/undefined|NaN|9\.900/);
    const rows = [...table.querySelectorAll("tbody tr:not([data-preis])")];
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

  // Four columns are too tight on a tablet: the table only from lg, cards below.
  it("shows the table from lg up and cards below", () => {
    const { container } = render(<WartungTabelle />);
    const tableWrap = container.querySelector("table")!.parentElement!;
    expect(tableWrap).toHaveClass("hidden", "lg:block");
    expect(container.querySelector("[data-wartung-karte]")!.parentElement).toHaveClass("lg:hidden");
  });

  it("stacks the same tiers as cards for small screens, price after Ergebnis", () => {
    const { container } = render(<WartungTabelle />);
    const cards = container.querySelectorAll("[data-wartung-karte]");
    expect(cards).toHaveLength(4);
    wartungTiers.forEach((t, i) => {
      expect(cards[i]).toHaveTextContent(t.name);
      expect(cards[i]).toHaveTextContent(t.motto);
      for (const z of wartungZeilen) for (const item of t.zeilen[z.id]) expect(cards[i]).toHaveTextContent(item);
      expect(cards[i].querySelector("[data-ergebnis] li")).toBeNull();
      expect(cards[i].querySelector("h3")).not.toHaveTextContent(wartungPreis(t));
      const preis = cards[i].querySelector("[data-preis]")!;
      expect(preis).toHaveTextContent(wartungPreis(t));
      expect(cards[i].querySelector("[data-ergebnis]")!.compareDocumentPosition(preis) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
    expect(cards[3]).not.toHaveTextContent("€");
    expect(cards[3].querySelector("[data-preis]")).toHaveTextContent(wartungTiers[3].grenze!);
  });

  // Ajdin 2026-11-12: most clients take Minimum or Basis, so no tier is pushed.
  it("marks no tier as the suggested one", () => {
    const { container } = render(<WartungTabelle />);
    expect(container.querySelector("table .bg-sonnenlicht, table .border-vrelo-petrol, table .bg-vrelo-petrol")).toBeNull();
    const klassen = [...container.querySelectorAll("[data-wartung-karte]")].map((k) => k.className);
    expect(new Set(klassen).size).toBe(1);
  });
});
