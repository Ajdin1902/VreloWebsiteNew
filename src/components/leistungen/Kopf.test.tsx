import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

import { Kopf } from "./Kopf";
import { GARANTIE } from "@/lib/garantie";
import { WARTUNG_KUENDIGUNG } from "@/lib/wartung";

const hero = { eyebrow: "Leistungen", titel: "Titel", sub: "Sub" };

describe("Kopf", () => {
  it("links the guarantee line to So arbeite ich", () => {
    render(<Kopf hero={hero} src="leistungen" />);
    const link = screen.getByRole("link", { name: GARANTIE.titel });
    expect(link).toHaveAttribute("href", "/so-arbeite-ich#garantie");
    // Final review 2026-12-21: never marked by colour alone (WCAG 1.4.1).
    expect(link).toHaveClass("underline");
  });

  // The Betreuung page says its own terms; the build guarantee does not cover it.
  it("keeps a custom line as plain text", () => {
    render(<Kopf hero={hero} src="leistung-betreuung" zusatz={WARTUNG_KUENDIGUNG} />);
    expect(screen.getByText(WARTUNG_KUENDIGUNG)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: WARTUNG_KUENDIGUNG })).toBeNull();
  });
});
