import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import ProzessautomatisierungPage, { metadata } from "./page";
import { PROZESS } from "@/lib/leistungenPages";
import { GARANTIE } from "@/lib/garantie";
import { faqHref } from "@/lib/faq";
import { referenzen } from "@/lib/referenzen";
import { canonical } from "@/lib/site";

const velp = referenzen.find((r) => r.slug === "velp")!;

describe("/leistungen/prozessautomatisierung", () => {
  it("keeps its address and search title", () => {
    expect(metadata.title).toBe(PROZESS.meta.title);
    expect(metadata.alternates?.canonical).toBe(canonical("/leistungen/prozessautomatisierung"));
  });

  it("shows four tasks by hand and on their own", () => {
    render(<ProzessautomatisierungPage />);
    for (const a of PROZESS.aufgaben.liste) {
      expect(screen.getByRole("heading", { level: 3, name: a.titel })).toBeInTheDocument();
      expect(screen.getByText(a.heute)).toBeInTheDocument();
      expect(screen.getByText(a.dann)).toBeInTheDocument();
    }
  });

  it("shows Velp's chain with the number Alen approved", () => {
    const { container } = render(<ProzessautomatisierungPage />);
    expect(screen.getByRole("heading", { level: 2, name: velp.titel })).toBeInTheDocument();
    expect([...container.querySelectorAll("ol > li")].map((l) => l.textContent)).toEqual(velp.ablauf!.map((s, i) => `${i + 1}${s.werkzeug}${s.titel}`));
    expect(container).toHaveTextContent(`${velp.zahl!.wert}${velp.zahl!.text}`);
    expect(container).toHaveTextContent(PROZESS.ok);
    expect(screen.getByRole("link", { name: PROZESS.beispiel.link })).toHaveAttribute("href", "/referenzen#referenz-velp");
  });

  it("links the guarantee to its conditions (UWG §5)", () => {
    render(<ProzessautomatisierungPage />);
    expect(screen.getByRole("link", { name: GARANTIE.faqLink })).toHaveAttribute("href", faqHref(GARANTIE.faqFrage));
  });

  it("books the Erstgespräch with its own src", () => {
    const { container } = render(<ProzessautomatisierungPage />);
    expect(container.querySelectorAll("a[href='/kontakt?src=leistung-prozessautomatisierung']")).toHaveLength(2);
  });
});
