import { describe, it, expect } from "vitest";
import { SO_ARBEITE_ICH } from "./soArbeiteIch";
import { GARANTIE } from "./garantie";
import { findCopyIssues } from "./ratgeberCopy";

const strings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
const all = strings(SO_ARBEITE_ICH);
const words = (s: string) => s.trim().split(/\s+/).length;

describe("SO_ARBEITE_ICH", () => {
  it("passes the copy guards", () => {
    for (const s of all) expect(findCopyIssues(s), s).toEqual([]);
  });

  // Offer pages are price-free; the 20 % stays internal; no claim the conditions do not carry.
  it("names no price and makes no claim the conditions do not carry", () => {
    expect(all.filter((s) => /€|\bEuro\b|%|Prozent|\b20\b|garantiert|spart|DSGVO|keine monatlichen|sicher weiter|BMW/i.test(s))).toEqual([]);
  });

  it("walks the eight steps in order", () => {
    expect(SO_ARBEITE_ICH.weg.schritte.map((s) => s.titel)).toEqual([
      "Erstgespräch", "Messung", "Fahrplan", "Angebot", "Bau", "Test", "Abnahme", "Feinschliff",
    ]);
  });

  it("shows the shared guarantee first, then its two parts", () => {
    const k = SO_ARBEITE_ICH.garantie.karten;
    expect(k).toHaveLength(3);
    expect(k[0]).toEqual({ titel: GARANTIE.titel, text: GARANTIE.text });
    expect(k.slice(1)).toEqual(GARANTIE.teile);
  });

  it("offers both payment models, like the FAQ", () => {
    expect(SO_ARBEITE_ICH.zahlung.modelle.map((m) => m.titel)).toEqual(["Festpreis", "Nach Ergebnis"]);
    // Ajdin 2026-12-21: a setup fee at the order, credited against the first results.
    expect(SO_ARBEITE_ICH.zahlung.modelle[1].text).toContain("Setup-Gebühr");
    expect(SO_ARBEITE_ICH.zahlung.modelle[1].text).toContain("Guthaben");
  });

  // UWG § 7: a review request only with consent given beforehand. KI data wording: sensitive data, within the EU.
  it("asks for reviews only with consent and keeps sensitive data within the EU", () => {
    expect(SO_ARBEITE_ICH.bonus.punkte[0].text).toContain("vorher zugestimmt");
    const daten = SO_ARBEITE_ICH.eigentum.punkte.join(" ");
    expect(daten).toContain("innerhalb der EU");
    expect(daten).toContain("Sensible Daten");
  });

  // Ajdin 2026-12-21: the build is paid once; running costs go to the provider (never „keine monatlichen Kosten“).
  // Ajdin 2026-12-21: its own short section between „Alles gehört dir“ and Betreuung.
  // Ajdin 2026-12-21: Erstgespräch, Messung, Fahrplan and Angebot cost nothing.
  it("marks the first four steps as free, and only those", () => {
    expect(SO_ARBEITE_ICH.weg.schritte.map((s) => "kostenlos" in s && s.kostenlos === true)).toEqual([
      true, true, true, true, false, false, false, false,
    ]);
  });

  it("says the build is a one-time payment and where the running costs go", () => {
    expect(SO_ARBEITE_ICH.eigentum.punkte.join(" ")).not.toContain("Abo");
    const e = `${SO_ARBEITE_ICH.abo.titel} ${SO_ARBEITE_ICH.abo.sub}`;
    for (const s of ["einmal", "kein Abo", "beim Anbieter"]) expect(e).toContain(s);
  });

  it("calls the bonus a bonus, free", () => {
    expect(SO_ARBEITE_ICH.bonus.titel).toBe("Bonus.");
    expect(SO_ARBEITE_ICH.bonus.sub).toBe("Das kriegst du gratis dazu.");
  });

  // Ajdin 2026-12-21: a short page, headlines carry it.
  it("keeps every subtitle and card text short", () => {
    const kurz = [
      SO_ARBEITE_ICH.kopf.sub, SO_ARBEITE_ICH.weg.sub, SO_ARBEITE_ICH.bonus.sub, SO_ARBEITE_ICH.person.sub, SO_ARBEITE_ICH.betreuung.sub,
      ...[SO_ARBEITE_ICH.weg.schritte, SO_ARBEITE_ICH.garantie.karten, SO_ARBEITE_ICH.zahlung.modelle, SO_ARBEITE_ICH.bonus.punkte].flat().map((c) => c.text),
    ];
    expect(kurz.filter((s) => words(s) > 18)).toEqual([]);
  });
});
