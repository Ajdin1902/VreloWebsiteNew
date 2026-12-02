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

  it("shows one finished job and what then happens by itself", () => {
    const { container } = render(<ProzessautomatisierungPage />);
    const { heading, ausloeser, danach, ok } = PROZESS.auftrag;
    expect(screen.getByRole("heading", { level: 2, name: heading })).toBeInTheDocument();
    expect(screen.getByText(ausloeser)).toBeInTheDocument();
    const schritte = [...container.querySelectorAll("[data-danach] > li")];
    expect(schritte.map((s) => s.textContent)).toEqual(danach.map((d) => `✓${d.text}${"ok" in d ? ok : ""}`));
    expect(container).toHaveTextContent(PROZESS.auftrag.auch);
  });

  it("shows Velp's chain with the number Alen approved", () => {
    const { container } = render(<ProzessautomatisierungPage />);
    expect(screen.getByRole("heading", { level: 2, name: velp.titel })).toBeInTheDocument();
    expect([...container.querySelectorAll("ol > li")].map((l) => l.textContent)).toEqual(velp.ablauf!.map((s, i) => `${i + 1}${s.werkzeug}${s.titel}`));
    expect(container).toHaveTextContent(`${velp.zahl!.wert}${velp.zahl!.text}`);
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
