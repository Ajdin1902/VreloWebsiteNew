import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import KiAgentenPage, { metadata } from "./page";
import { KI_AGENTEN, KI_AGENTEN_PATH } from "@/lib/kiAgenten";
import { HOME } from "@/lib/home";
import { referenzen } from "@/lib/referenzen";
import { canonical } from "@/lib/site";

// Ajdin 2026-12-01: the eight assistants in the team-PDF look, closing on the Erstgespräch.
const NAMEN = /\b(Henri|Hugo|Alma|Mila|Odin|Nora|Hilario|Amabel|Rada|Mirna|Odmor|Nehira|Iskra|Edib)\b/;

describe("/leistungen/ki-agenten", () => {
  it("sets title, description and canonical", () => {
    expect(metadata.title).toBe(KI_AGENTEN.metaTitle);
    expect(metadata.description).toBe(KI_AGENTEN.metaDescription);
    expect(metadata.alternates?.canonical).toBe(canonical(KI_AGENTEN_PATH));
  });

  // Review 2026-12-02: the page had no proof. The family tie is left out here on Ajdin's decision;
  // the link leads to the case on /referenzen, which names it.
  it("shows a real assistant and Mirsad's words before the eight", () => {
    const { container } = render(<KiAgentenPage />);
    const mdz = referenzen.find((r) => r.slug === "mdz")!;
    const stimme = screen.getByText(mdz.stimme.text);
    expect(stimme.closest("figure")).not.toHaveTextContent("Betrieb meines Vaters");
    expect(screen.getByRole("link", { name: "MDZ im Detail ansehen" })).toHaveAttribute("href", "/referenzen#referenz-mdz");
    expect(container.querySelector("video")).not.toBeNull();
    const acht = screen.getByRole("heading", { name: KI_AGENTEN.assistenten.heading });
    expect(stimme.compareDocumentPosition(acht) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("runs hero, the real one, the eight, what changes, the last word and the close", () => {
    const { container } = render(<KiAgentenPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(KI_AGENTEN.hero.titel);
    const h2s = [...container.querySelectorAll("h2")].map((h) => h.textContent?.trim());
    expect(h2s).toEqual([HOME.beispiel.heading, "Einer für jede Aufgabe.", "Das ändert sich bei euch.", "Du hast das letzte Wort.", "Fang mit einem an."]);
    expect(container).not.toHaveTextContent("Warum ich");
  });

  // The page is the LinkedIn landing: its link card shows the team, not the site default.
  it("has its own share picture", () => {
    const dir = join(process.cwd(), "src/app/leistungen/ki-agenten");
    expect(existsSync(join(dir, "opengraph-image.jpg"))).toBe(true);
    const alt = readFileSync(join(dir, "opengraph-image.alt.txt"), "utf8");
    // The share picture is the team without the word that the page lays over it.
    expect(KI_AGENTEN.hero.alt).toBe(`${alt.trim()}, darüber das Wort HARMONIE`);
  });

  it("books the Erstgespräch from hero and close only", () => {
    const { container } = render(<KiAgentenPage />);
    expect(container.querySelectorAll("a[href='/kontakt?src=agenten']")).toHaveLength(2);
  });

  it("shows no cast name, also in pictures", () => {
    const { container } = render(<KiAgentenPage />);
    const bilder = [...container.querySelectorAll("img")].flatMap((i) => [i.getAttribute("src") ?? "", i.getAttribute("alt") ?? ""]);
    for (const t of [container.textContent ?? "", ...bilder]) expect(t).not.toMatch(NAMEN);
  });
});
