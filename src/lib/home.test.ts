import { describe, it, expect } from "vitest";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { HOME } from "./home";
import { KI_AGENTEN } from "./kiAgenten";
import { referenzen } from "./referenzen";
import { findCopyIssues } from "./ratgeberCopy";

// Spec docs/superpowers/specs/2026-12-02-homepage-harmonie-design.md (Ajdin 2026-12-02).
function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === "object") return Object.values(v).flatMap(strings);
  return [];
}

const alles = strings(HOME).join("\n");
const datei = (p: string) => join(process.cwd(), "public", p);

describe("homepage copy", () => {
  it("tells the story in Ajdin's order", () => {
    expect(HOME.hero.titel).toBe("Mehr Arbeit als Leute? Hol dir acht Helfer dazu.");
    expect([
      HOME.alltag.heading,
      HOME.mehrArbeit.heading,
      HOME.harmonie.heading,
      HOME.abteilungen.heading,
      HOME.referenzen.heading,
      HOME.start.heading,
    ]).toEqual([
      "Der Tag geht für Kleinkram drauf.",
      "Es ist mehr Arbeit da als Menschen.",
      "So fühlt sich Harmonie bei der Arbeit an.",
      "Für jede Abteilung einer.",
      "So läuft es in echten Betrieben.",
      "So fangen wir an.",
    ]);
  });

  // DIHK report December 2025, page 4: the number only holds with „zumindest teilweise“.
  it("quotes the DIHK number as the report does and links it", () => {
    expect(HOME.mehrArbeit.zahl).toBe("36 %");
    expect(HOME.mehrArbeit.zahlText).toBe("der Unternehmen können offene Stellen zumindest teilweise nicht besetzen.");
    expect(HOME.mehrArbeit.quelle.label).toContain("DIHK-Fachkräftereport 2025/2026");
    expect(HOME.mehrArbeit.quelle.href).toBe(
      "https://www.dihk.de/de/newsroom/dihk-legt-fachkraeftereport-2025-2026-vor-159712",
    );
  });

  it("names what runs on its own right after the OK promise", () => {
    expect(HOME.abteilungen.ok.titel).toBe("Nichts geht ohne dein OK raus.");
    expect(HOME.abteilungen.ok.text).toMatch(/^Automatisch läuft nur, was du vorher freigegeben hast\./);
    expect(HOME.abteilungen.ok.text).toContain("innerhalb der EU");
  });

  it("quotes Mirsad word for word, with the family tie", () => {
    const mdz = referenzen.find((r) => r.slug === "mdz")!;
    const satz = HOME.harmonie.stimme.text.replace(/[„“]/g, "");
    expect(satz.length).toBeGreaterThan(40);
    expect(mdz.stimme!.text).toContain(satz);
    expect(HOME.harmonie.stimme.name).toBe(mdz.stimme!.name);
    expect(HOME.harmonie.stimme.betrieb).toContain(mdz.name);
    expect(HOME.harmonie.stimme.betrieb).toContain(mdz.familie!.kurz);
  });

  it("has one short line for each of the eight", () => {
    const ids = KI_AGENTEN.assistenten.liste.map((a) => a.id);
    expect(Object.keys(HOME.abteilungen.zeilen).sort()).toEqual([...ids].sort());
    for (const z of Object.values(HOME.abteilungen.zeilen)) expect(z.length, z).toBeLessThanOrEqual(45);
  });

  // No Vrelo price; the running costs are named, never denied (UWG §5).
  it("names only the server cost and that the AI usage runs on", () => {
    expect(alles.match(/(\S+ )?\d[\d.,]*\s*(€|Euro|EUR)/g)).toEqual(["rund 30 €"]);
    expect(alles).toContain("Lexware Office"); // lexoffice is the old name
    expect(alles).toContain("KI-Nutzung");
    expect(alles).not.toMatch(/keine monatlichen|kostet nichts/i);
  });

  // Weininger on the phone, 2026-11-23: „wir wollen einen Menschen“.
  it("never sells the assistants instead of people", () => {
    expect(alles).not.toMatch(/ersetz|statt ein|anstatt|anstelle|nicht mehr einstellen|Personal sparen/i);
  });

  it("ships the film light enough for the web, with its poster", () => {
    expect(existsSync(datei(HOME.hero.film.poster))).toBe(true);
    expect(statSync(datei(HOME.hero.film.mp4)).size).toBeLessThan(5_000_000);
    expect(HOME.hero.film.kennzeichnung).toBe("KI-generiertes Video");
  });

  it("passes the German copy guards", () => {
    for (const s of strings(HOME)) expect(findCopyIssues(s), s).toEqual([]);
    expect(alles).not.toMatch(/, und /);
  });
});
