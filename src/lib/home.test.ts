import { describe, it, expect } from "vitest";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { HOME } from "./home";
import { KI_AGENTEN } from "./kiAgenten";
import { referenzen } from "./referenzen";
import { faqGroups } from "./faq";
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
    expect(HOME.hero.titel).toBe("Mehr Arbeit als Leute? Den Bürokram erledigt ab jetzt ein digitaler Assistent.");
    // HomeHero sets the answer on its own line: it splits the title at the one „? “.
    expect(HOME.hero.titel.split("? ")).toHaveLength(2);
    expect([
      HOME.alltag.heading,
      HOME.mehrArbeit.heading,
      HOME.harmonie.heading,
      HOME.abteilungen.heading,
      HOME.referenzen.heading,
      HOME.start.heading,
    ]).toEqual([
      "Der Tag geht für Kleinkram drauf.",
      "Es ist mehr Arbeit vorhanden als Mitarbeiter.",
      "Helfer, die zu deinem Betrieb passen.",
      "Zusammen bringen sie dir HARMONIE.",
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

  // Ajdin 2026-12-02: here without the sentence on what runs automatically; the KI-Agenten page keeps it.
  it("promises the OK and where the data is processed", () => {
    expect(HOME.abteilungen.ok.titel).toBe("Nichts geht ohne dein OK raus.");
    expect(HOME.abteilungen.ok.text).toContain("innerhalb der EU");
  });

  // Ajdin 2026-12-02: Alen's sentence stands alone here and is gone from his longer quote.
  it("praises with Alen's one sentence, not said twice on the page", () => {
    const velp = referenzen.find((r) => r.slug === "velp")!;
    expect(HOME.harmonie.stimme).toEqual({ text: "„Ich muss nicht mehr an alles denken.“", name: velp.stimme!.name, betrieb: "Velp · Videoagentur" });
    expect(velp.stimme!.text).not.toContain("an alles denken");
  });

  it("has one short line for each of the eight", () => {
    const ids = KI_AGENTEN.assistenten.liste.map((a) => a.id);
    expect(Object.keys(HOME.abteilungen.zeilen).sort()).toEqual([...ids].sort());
    expect(HOME.abteilungen.zeilen.marketing).toBe("Aus Beiträgen werden Aufträge."); // the result, not the process (Ajdin)
    for (const z of Object.values(HOME.abteilungen.zeilen)) expect(z.length, z).toBeLessThanOrEqual(45);
  });

  // No Vrelo price; the running costs are named, never denied (UWG §5).
  it("names no price and that running costs remain", () => {
    expect(alles).not.toMatch(/€|Euro|EUR/);
    expect(alles).toContain("Lexware Office"); // lexoffice is the old name
    expect(alles).toContain("Die laufenden Kosten sind ein Bruchteil der Gehaltskosten.");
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

  // The body carries the words people search for (the title promises them).
  it("names KI, Prozessautomatisierung and Regensburg in the body", () => {
    expect(HOME.hero.eyebrow).toContain("KI-Assistenten");
    expect(HOME.ich.text.join(" ")).toMatch(/Prozessautomatisierung.*Regensburg/);
  });

  // On a phone the film's burnt-in captions are about 10 px, so they repeat as text.
  it("repeats the film's captions as text, in order, inside the film", () => {
    const u = HOME.hero.film.untertitel;
    expect(u[0]).toEqual([0, 3.29, "Chef, kurze Frage: Wo liegt das Angebot für Huber?"]);
    expect(u.at(-1)![2]).toBe("… Läuft.");
    u.forEach(([a, b], i) => {
      expect(a).toBeLessThan(b);
      if (i) expect(a).toBeGreaterThanOrEqual(u[i - 1][1]);
    });
    expect(u.at(-1)![1]).toBeLessThanOrEqual(54.6);
  });

  // Ajdin 2026-12-02: Harmonie was not clear and came up twice. It is said once, at the eight, with what it means.
  it("says what Harmonie means once, where the eight are introduced", () => {
    expect(HOME.abteilungen.erklaerung).toBe("Dein Arbeitsalltag läuft. Dein Kopf ist frei.");
    expect(HOME.abteilungen.buchstaben).toBe("Ihre Anfangsbuchstaben ergeben das Wort.");
    expect(strings(HOME.harmonie).join(" ")).not.toMatch(/harmonie/i);
  });

  // Critique 2026-12-02: each message belongs to the small task under it.
  it("pairs every phone message with its task", () => {
    expect(HOME.alltag.karten.map((k) => [k.meldung, k.satz])).toEqual([
      ["Kannst du das noch ins System eintragen?", "Dieselben Daten zweimal eintippen."],
      ["Wo ist das Angebot?", "Kunden vertrösten, die auf ein Angebot warten."],
      ["Bin heute krank.", "Den Plan umwerfen, weil jemand krank ist."],
      ["Drei Rechnungen sind noch nicht geschrieben.", "Abends Rechnungen schreiben."],
    ]);
  });

  // The steps name the offer and the onboarding the guarantee counts from.
  it("names the fixed price and the onboarding before the build", () => {
    expect(HOME.start.schritte[2].text).toMatch(/Angebot mit festem Preis.*Onboarding.*nichts lernen/);
  });

  it("answers four owner questions with the FAQ's own entries", () => {
    const alle = faqGroups.flatMap((g) => g.entries.map((e) => e.question));
    expect(HOME.fragen.fragen).toHaveLength(4);
    for (const f of HOME.fragen.fragen) expect(alle).toContain(f);
  });

  // Ajdin's own wording (2026-12-02).
  it("keeps the guarantee sentence as Ajdin wrote it", () => {
    expect(HOME.start.garantie).toBe(
      "Das erste Ergebnis läuft zwei Wochen nach dem Onboarding. Wenn nicht, bekommst du alles zurück, was du bis dahin gezahlt hast.",
    );
  });

  it("passes the German copy guards", () => {
    for (const s of strings(HOME)) expect(findCopyIssues(s), s).toEqual([]);
    expect(alles).not.toMatch(/, und /);
  });
});
