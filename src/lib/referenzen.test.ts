import { describe, it, expect } from "vitest";
import { ERFAHRUNG, referenzen, referenzAnchorId } from "./referenzen";

// Walk the copy object and collect every string, so the guards below cover
// every field of every card without listing them by hand. (Same pattern as
// makler.test.ts.)
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) strings(v, out);
  else if (value && typeof value === "object") for (const v of Object.values(value)) strings(v, out);
  return out;
}

const all = strings([referenzen, ERFAHRUNG]);
const [mdz, velp] = referenzen;

// No Vrelo price ever appears on the site.
const CURRENCY = /€|\bEUR\b|\d\s*(Euro|netto)\b/i;

describe("referenzen copy", () => {
  it("ships MDZ first, then Velp, with unique slugs", () => {
    expect(referenzen.map((r) => r.slug)).toEqual(["mdz", "velp"]);
  });

  // Ajdin 2026-12-02: short, only the most important things.
  it("tells each case in one line before and three results", () => {
    for (const r of referenzen) {
      expect(r.logo.src.startsWith("/images/referenzen/"), r.slug).toBe(true);
      expect(r.jetzt, r.slug).toHaveLength(3);
      for (const s of [r.vorher, ...r.jetzt]) expect(s.split(" ").length, s).toBeLessThanOrEqual(12);
    }
  });

  it("shows the MDZ clip and the Velp chain from HubSpot to ClickUp", () => {
    expect(mdz.clip).toEqual({ mp4: "/video/ki-assistent.mp4", poster: "/video/ki-assistent.webp" });
    expect(velp.ablauf!.map((s) => s.werkzeug)).toEqual(["HubSpot", "sevDesk", "BoldSign", "Google Drive", "ClickUp"]);
  });

  it("carries the family tie on MDZ only", () => {
    expect(mdz.familie).toBe("Betrieb meines Vaters");
    expect(velp.familie).toBeUndefined();
  });

  it("quotes Mirsad word for word", () => {
    expect(mdz.stimme.text).toBe("„Meine ganze Büroarbeit wird unterwegs direkt per Chatnachricht erledigt. Endlich kann ich, wenn ich nach Hause komme, wirklich Feierabend machen.“");
    expect(mdz.stimme.name).toBe("Mirsad Dzafic");
    expect(mdz.stimme.text.startsWith("„") && mdz.stimme.text.endsWith("“")).toBe(true);
  });

  it("pins the Velp number Alen approved (Ajdin 2026-12-02), with „rund“", () => {
    expect(velp.zahl).toEqual({ wert: "Rund 5 Std.", text: "pro Kunde gespart, weil sich die Projektaufgaben selbst anlegen" });
  });

  it("pins the MDZ number Mirsad confirmed", () => {
    expect(mdz.zahl).toEqual({ wert: "2 Std./Tag", text: "Büroarbeit weniger" });
  });

  // An employee's work, never a client of the studio; the company stays unnamed (Ajdin 2026-11-04).
  it("says the 160 hours come from Ajdin's time as an employee", () => {
    expect(ERFAHRUNG.zahl).toMatch(/^Über 160/);
    expect(ERFAHRUNG.text).toContain("als Angestellter");
    expect(ERFAHRUNG.text).not.toMatch(/BMW|Kunde/);
  });

  it("never says kostenlos, never leaks private data, spells names in ASCII", () => {
    expect(all.filter((s) => /kostenlos|pro bono/i.test(s))).toEqual([]);
    expect(all.filter((s) => /IBAN|Steuernummer|Umsatz/i.test(s))).toEqual([]);
    expect(all.filter((s) => /[ČčĆćŽžŠšĐđ]/.test(s))).toEqual([]);
  });

  it("builds the anchor id from the slug", () => {
    expect(referenzAnchorId("mdz")).toBe("referenz-mdz");
  });

  it("uses German quotes, never ASCII double quotes", () => {
    expect(all.filter((s) => s.includes('"'))).toEqual([]);
  });

  it("uses no dash at all (Gedankenstrich retired site-wide)", () => {
    expect(all.filter((s) => s.includes("—") || s.includes("–"))).toEqual([]);
  });

  it("pairs every opening German quote with a closing one", () => {
    for (const s of all) {
      const open = (s.match(/„/g) ?? []).length;
      const close = (s.match(/“/g) ?? []).length;
      expect({ s, open, close }).toEqual({ s, open, close: open });
    }
  });

  it("names no price or currency (site rule)", () => {
    expect(all.filter((s) => CURRENCY.test(s))).toEqual([]);
  });

  it("uses generic masculine, no :innen gendered forms", () => {
    expect(all.filter((s) => /:innen\b/i.test(s))).toEqual([]);
  });
});
