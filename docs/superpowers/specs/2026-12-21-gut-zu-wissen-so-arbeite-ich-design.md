# „Gut zu wissen“ menu + the page „So arbeite ich“ (design)

**Status:** design, 2026-12-21, approach chosen by Ajdin (option 1). Branch `feat/so-arbeite-ich`.
**Sources of the facts on the page:** HQ [Pricing.md → Gültige Konditionen](../../../../Knowledge/Strategy/Pricing.md#gültige-konditionen) (guarantee in three parts, two payment models, bonus) and HQ [mission.md](../../../../Knowledge/Strategy/mission.md) („What concretely sets the offer apart“, 2026-12-21). On conflict those win; this page only says them in public words.

## Intent

Visitors should see in one place what sets Vrelo apart from other AI agencies: the risk sits with Vrelo, he chooses how to pay, bonuses come with every build, one person does everything, his data and systems stay his. Today these points are spread over the homepage, the FAQ and „Über mich“, or not on the site at all.

At the same time the top nav gets calmer: „Vorlagen“ and „Ratgeber“ move into one menu „Gut zu wissen“ together with the new page.

## Goals

- A new page `/so-arbeite-ich`, **short**: each section one headline + one subtitle, cards with a title and at most one short sentence. Headlines carry the page; little running text (Ajdin 2026-12-21).
- Top nav: `Leistungen ▾ · Referenzen · Über mich · FAQ · Gut zu wissen ▾ · Kontakt` (six items, was seven).
- „Gut zu wissen“ is a **menu only, no page of its own**: the label opens a panel with „So arbeite ich“, „Vorlagen“, „Ratgeber“.
- Every place that shows the shared guarantee (`GARANTIE`) links to `/so-arbeite-ich#garantie`.
- Uses images already in `public/images/`, no new ones.

## Non-goals

- No `/gut-zu-wissen` hub page (option 2, dropped: a page with no content of its own, one more click).
- No change to the Ratgeber or Vorlagen pages themselves.
- No new images, no video.
- No change to the Elektro offer's own guarantee (`elektroBauplanPage.ts`) or the parked `/makler`.

## Anti-goals (a failure even if it works)

- A long text page. If a section needs a paragraph, it is the wrong section.
- Any Vrelo price or the 20 % on the page (site rule: offer pages price-free; the 20-%-offer on the site waits, HQ todos). Allowed numbers: „2 Wochen“, „14 Tage“, „rund 30 €“ server, „die Hälfte“.
- Claims the conditions don't carry: „garantiert“, „spart ab dem ersten Tag“, „DSGVO-konform“, „keine monatlichen Kosten“, „läuft sicher weiter“.
- The header CTA losing prominence, or a second competing button on the page.

## Constraints (from the repo and HQ rules)

- Homepage look: cards on blank paper (`felder.ts`, `Abschluss`), colour and pictures only inside cards; never the old water system. Every headline checked at 320 px.
- Copy guards: „…“ quotes, no U+2013/U+2014, no „, und“, du-form, generic masculine; verify bytes after writing German.
- Share meta: `title` + `description` only.
- Primary CTA = the Erstgespräch: `Abschluss` with `KontaktButton` → `/kontakt?src=so-arbeite-ich` (new `CHECK_SRC.soArbeiteIch`). One button on the page, standing alone.
- Anchor `#garantie`: `scroll-mt-*` on the element with the `id`, never inside `Reveal`.
- Employer never named on the site: „Logistik eines Automobilkonzerns“.
- AI data wording: „innerhalb der EU“, sensitive data only; never „deine Daten“ wholesale.
- Review request only with consent given beforehand (UWG § 7): the bonus card says so.
- The guarantee's conditions stay reachable in one click (UWG § 5): the page's guarantee section links to the FAQ answer „Wie funktioniert die Garantie?“.

## Approaches

1. **Menu only + the page (chosen).** „Gut zu wissen“ is a toggle that opens the three links; the existing `LeistungenMenu` is generalized into one reusable menu so Leistungen and Gut zu wissen share the code. The guarantee links move to the new page.
2. **Hub page `/gut-zu-wissen`**, like `/leistungen`. Dropped: a page with no content of its own and one extra click to „So arbeite ich“.
3. **No page, a long FAQ section.** Dropped: Ajdin wants a page of its own with images, and it would be text-heavy.

## The design

### Nav

- `src/lib/nav.ts`: `navLinks` becomes the six top items; „Gut zu wissen“ is an entry with children `[{/so-arbeite-ich, „So arbeite ich“}, {/vorlagen, „Vorlagen“}, {/ratgeber, „Ratgeber“}]` (order as listed). Leistungen keeps its children (`leistungen`).
- Desktop: `LeistungenMenu` becomes a generic dropdown (same keyboard, Escape, outside-click and route-close behaviour). Leistungen keeps its label as a link to the hub plus a toggle; **Gut zu wissen is the toggle alone** (a `button`, no link).
- Gut zu wissen shows as active when the path is one of its children or below them (`/ratgeber/*`, `/vorlagen/*`); the active child carries `aria-current="page"`.
- Phone menu (`MobileNav`): the group as a label with its three links indented, like Leistungen today.
- Footer: stays a flat list of pages and adds „So arbeite ich“ (my call: a footer has room, and a flat list needs no menu).
- Burger stays below `lg` (my call; six items may fit a tablet, but that is a separate check).
- `nav.test.ts` and `Header.test.tsx` pinned to the new order; Website `CLAUDE.md` „Top nav“ line updated.

### The page `/so-arbeite-ich`

Copy in `src/lib/soArbeiteIch.ts` (data module like `home.ts`), the guarantee parts from `GARANTIE`. Drafts below; every German line goes through `stop-slop` before it ships.

| # | Section | Headline / subtitle (draft) | Cards | Image |
|---|---|---|---|---|
| 1 | Kopf | „So arbeite ich“ / „Vom ersten Gespräch bis zur Betreuung: was passiert, was du bekommst, wann du zahlst.“ | none | none |
| 2 | Der Weg | „Der Weg“ / „Du weißt immer, wo wir stehen.“ | 8 steps, title + a few words each: Erstgespräch (30 Minuten, kostenlos) · Messung (wir zählen nach, was die Aufgabe dich heute kostet) · Fahrplan (kostenlos, gehört dir) · Angebot (ein Preis) · Bau (auf deinem eigenen Server) · Test (nach 2 Wochen) · Abnahme · Feinschliff (14 Tage) | `vorab-fahrplan-beispiel.webp` at the Fahrplan step |
| 3 | `#garantie` | „Dein Risiko trage ich.“ / none or one line | (a) `GARANTIE.titel` + `GARANTIE.text` (my call: the same wording as everywhere, no second string) · (b) „Den vollen Preis erst nach der Abnahme.“ · (c) „14 Tage Feinschliff.“ (Sonderfälle aus dem echten Betrieb ergänze ich kostenlos) · under the cards the conditions as three short small-print lines from `GARANTIE` (the clock starts with all Zugänge · it rests while I wait on you · after the free Messung), so every link to `#garantie` reaches the conditions in one click (my call, UWG § 5) · link „Alle Fragen zur Garantie“ → FAQ | none |
| 4 | Zahlung | „Du entscheidest, wie du zahlst.“ | „Festpreis“ (die Hälfte bei Auftrag, die Hälfte nach der Abnahme) · „Nach Ergebnis“ (was du zahlst, richtet sich danach, was das System nachweislich erledigt) | none |
| 5 | Bonus | „Immer dabei, wo es passt.“ | „Bewertungen anfragen“ (nur bei Kunden, die vorher zugestimmt haben) · „Willkommensmail“ · „Status-Updates für deine Kunden“ | `assistenten/fuer-kunden.webp` |
| 6 | Ein Ansprechpartner | „Du sprichst nur mit mir.“ / „Beratung, Bau und Betreuung.“ | experience: Automatisierung in der Logistik eines Automobilkonzerns · Bauten in kleinen Betrieben | `portrait-sitzend.webp` (real photo) |
| 7 | Alles gehört dir | „Alles gehört dir.“ | Dein Server, deine Konten · sensible Daten verarbeitet die KI innerhalb der EU | `was-ich-baue.webp` or `bg-steps.webp` as a calm card |
| 8 | Betreuung | „Betreuung, wenn du willst.“ / „Ohne Betreuung läuft dein System weiter, nur ohne Updates.“ | link → `/leistungen/betreuung` | none |
| 9 | Abschluss | the shared `Abschluss` with the Erstgespräch button | | as `Abschluss` decides |

### The guarantee as one source

- `GARANTIE` (`src/lib/garantie.ts`) gains the two new parts (full price after the Abnahme, 14 days Feinschliff) as short lines, and its `faqAntwort` gains the matching bullets, so FAQ and page say the same (`garantie.test.ts` extended).
- A new `GARANTIE.seite = "/so-arbeite-ich#garantie"`. The existing link text „So funktioniert die Garantie“ points there from: `ueber-mich/page.tsx`, `BauplanGarantie` (Vorlagen + Bauplan-Check), `GarantieKarte` (Referenzen + Prozessautomatisierung), the homepage `SoStarten` (new link) and the Leistungen `Kopf` (new link beside the guarantee line). The homepage hero keeps the title as text (a link there competes with the first button).
- On `/so-arbeite-ich` itself the guarantee links to the FAQ answer, not to itself. The link text „So funktioniert die Garantie“ stays right, because `#garantie` shows the conditions.
- `GARANTIE.titel` stays as it is site-wide; the hero and its tests do not change.

### Payment in the FAQ (Ajdin 2026-12-21)

- Both models go public now, without any number. The FAQ answer „Wie wird bezahlt?“ (`src/lib/faq.ts`, its comment „always 50/50 …“ and `faq.test.ts`) changes to the same two models as section 4: Festpreis (die Hälfte bei Auftrag, die Hälfte nach der Abnahme) or nach Ergebnis (richtet sich danach, was das System nachweislich erledigt). The legal check of the Angebot clause stays open in HQ Pricing.md; it covers the contract, not these lines.

### Registration

- `sitemap.ts` + `sitemap.test.ts`: `/so-arbeite-ich`.
- `CHECK_SRC.soArbeiteIch = "so-arbeite-ich"`.
- The page joins the price-free copy tests (no `€` except „rund 30 €“, no „%“, no „Prozent“).
- `docs/pages.md`: one `## /so-arbeite-ich` section.

## Left to the builder

- Card layout per section (grid, row, list) within the homepage look, as long as each section stays one screen on desktop.
- Which water image goes in section 7, crop and `sizes`.
- Whether the 8 steps render as a numbered row or a compact list on phones.
- Test shapes, within the repo's patterns.

## Open (Ajdin)

- None blocking (builder check done 2026-12-21; its payment question answered by Ajdin, the other two settled as my calls). Copy drafts above are proposals; Ajdin reads them on localhost before anything is pushed to `main`.
