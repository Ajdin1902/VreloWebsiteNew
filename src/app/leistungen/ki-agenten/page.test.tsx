import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import KiAgentenPage, { metadata } from "./page";
import { KI_AGENTEN, KI_AGENTEN_PATH } from "@/lib/kiAgenten";
import { canonical } from "@/lib/site";

// Ajdin 2026-12-01: the eight assistants in the team-PDF look, closing on the Erstgespräch.
const NAMEN = /\b(Hilario|Amabel|Rada|Mirna|Odmor|Nehira|Iskra|Edib|Henri|Hugo|Alma|Mila|Odin|Nora)\b/;

describe("/leistungen/ki-agenten", () => {
  it("sets title, description and canonical", () => {
    expect(metadata.title).toBe(KI_AGENTEN.title);
    expect(metadata.description).toBe(KI_AGENTEN.metaDescription);
    expect(metadata.alternates?.canonical).toBe(canonical(KI_AGENTEN_PATH));
  });

  it("runs hero, the three outcomes, the eight, the last word and the close", () => {
    const { container } = render(<KiAgentenPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(KI_AGENTEN.line);
    const h2s = [...container.querySelectorAll("h2")].map((h) => h.textContent?.trim());
    expect(h2s).toEqual(["Wenn alles ineinandergreift.", "Einer für jede Aufgabe.", "Du hast das letzte Wort.", "Fang mit einem an."]);
    expect(container).not.toHaveTextContent("Warum ich");
  });

  // The page is the LinkedIn landing: its link card shows the team, not the site default.
  it("has its own share picture, team only, no names", () => {
    const dir = join(process.cwd(), "src/app/leistungen/ki-agenten");
    expect(existsSync(join(dir, "opengraph-image.jpg"))).toBe(true);
    const alt = readFileSync(join(dir, "opengraph-image.alt.txt"), "utf8");
    expect(alt.trim()).toBe(KI_AGENTEN.hero.alt);
  });

  it("books the Erstgespräch from hero and close only", () => {
    const { container } = render(<KiAgentenPage />);
    expect(container.querySelectorAll("a[href='/kontakt?src=agenten']")).toHaveLength(2);
  });

  it("shows no robot name and no HARMONIE, also in pictures", () => {
    const { container } = render(<KiAgentenPage />);
    const bilder = [...container.querySelectorAll("img")].flatMap((i) => [i.getAttribute("src") ?? "", i.getAttribute("alt") ?? ""]);
    for (const t of [container.textContent ?? "", ...bilder]) {
      expect(t).not.toMatch(NAMEN);
      expect(t).not.toMatch(/harmonie/i);
    }
  });
});
