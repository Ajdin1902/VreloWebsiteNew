# /leistungen/ki-agenten: the eight assistants, in the PDF look

Design, 2026-12-01 (Ajdin + Claude). Status: draft for Ajdin's approval.

> **Names (Ajdin 2026-12-02, replaces every „no names“ rule below):** the cards show the current names with their job (no „Digitaler Assistent“ line above the name), in the order that spells HARMONIE; the word lies over the hero picture, one letter per robot (HTML, not in the image file); H1 „Acht digitale Assistenten für mehr Harmonie bei der Arbeit.“ The replaced names stay forbidden (tested).
>
> **Changes (Ajdin 2026-12-02):** the owner's assistant has no drones (removed in `scripts/assistenten-bilder.py`) · the three outcome cards show robot scenes cropped from the film stills (s08, j3, j5) instead of the PDF's 3D people · both OK promises add „Automatisch läuft nur, was du vorher freigegeben hast.“ · the names in this repo's docs, script and tests stay.

## Intent

The KI-Agenten page becomes the place LinkedIn posts and the HARMONIE film send people. A visitor meets the eight digital assistants, sees what each takes off the team, sees that nothing goes out without the owner's OK, and books a 30-minute Erstgespräch.

The page reuses the look and the copy of the sales PDF `Knowledge/marketing/cast/team-pdf/HARMONIE-Team-v2.html` (PayPal-DE grammar in Vrelo colours), shorter than the PDF's 14 pages.

## Goals

- The eight robots with picture and job, several per row at equal height.
- The PDF look across the whole page: Plus Jakarta Sans 800 with tight tracking for headlines, rounded 22 px cards, colour fields in Petrol `#1B5063`, Tiefes Wasser `#0A2538`, Gletscher `#DCE7EB`, Sonnenlicht `#F4E4C1`, amber `#D4A24C` only for ticks and accents, pill buttons.
- Ends on booking the Erstgespräch (`/kontakt?src=agenten`).
- First version runs on localhost for Ajdin to look at. Nothing is pushed to `main` without his OK.

## Non-goals

- **No robot names, no „HARMONIE“** anywhere on the page, in alt texts or in file names (trademark check pending; root CLAUDE.md rule). The plain German word „Harmonie“ is also left out to keep it simple.
- No film yet. The hero gets a picture now; the film replaces it in a later change.
- No section „Ein Auftrag, acht Helfer“ (the heat-pump walk-through): Ajdin left it out of this version.
- No price, no client names, no numbers or results (none of the eight is built yet).
- No changes to other pages, the menu or the PDF.

## Anti-goals (it has failed if)

- A robot reads as a replaced employee, or the page reads as staff replacement.
- The Inhaber-Assistent reads as included, a bonus or part of a package.
- Anything reads as if it goes out without the owner's OK.
- A robot name or HARMONIE shows up in the HTML.
- It looks like the old site sections with robots pasted in, instead of the PDF.

## Constraints

- Brand rules: German quotes „…“, no Gedankenstrich (U+2013/U+2014), no comma before „und“, du-form, no hype words. Verify bytes after writing German copy (Edit tool can downgrade quotes).
- Data location wording: „innerhalb der EU“ only.
- `leistungenPages.ts` reads `KI_AGENTEN.title` (menu label) and `KI_AGENTEN.line` (menu blurb), `sitemap.ts` reads `KI_AGENTEN_PATH`: keep those three exports.
- Robots are clearly not real, the v2 people pictures are stylised 3D: no „KI-generiertes Bild“ label needed (same as the printed PDF).
- Next 16 dev server: the Website repo already has the Turbopack cache fix.

## Approaches

1. **Rebuild the page in place, in the PDF look (chosen).** Same URL, site header and footer stay; everything between them is new sections in the PDF style. The site already loads the PDF's fonts and colours.
2. A separate LinkedIn landing page, leaving the KI-Agenten page as it is. Dropped: two pages saying the same thing, and Ajdin asked to turn this page into it.
3. Keep the site's current section style and drop the robot cards in. Dropped: not the PDF look Ajdin asked for.

## The page, section by section

Background of the page: Papier (`#F4EFE6`), as everywhere on the site. Cards carry the colour fields. Width `max-w-6xl` like the rest of the site.

### 1 · Hero

```
KI-AGENTEN                                         (eyebrow, small caps)
Acht digitale Assistenten nehmen                   (H1, 800, tight)
deinem Team die stressige Arbeit ab.
[ Erstgespräch buchen ]                            (pill, dark)

┌─────────────────────────────────┐┌──────────────┐
│ team picture (eight robots at   ││ 8            │  petrol card
│ a clear spring)                 ││ Helfer für   │
│                                 ││ dich und     │
│                                 ││ dein Team.   │
│                                 ││ Ein Ziel:    │  (amber)
│                                 ││ Abends ist   │
│                                 ││ dein Kopf    │
│                                 ││ frei.        │
└─────────────────────────────────┘└──────────────┘
```

- Picture: `cast/v2/team.png` (the PDF cover picture). Alt: „Acht digitale Assistenten als Team an einer klaren Quelle“.
- Later the film takes the picture's place (separate change).
- On a phone the two cards stack.

### 2 · Wenn alles ineinandergreift.

H2 „Wenn alles ineinandergreift.“ Three cards in a row (stacked on a phone), each a picture on top and text below, copy as in the PDF:

| Field | Picture | Label | Claim | Text |
|---|---|---|---|---|
| Petrol | `v2/inhaber.png` | Für dich | Abends ist der Kopf frei. | Du weißt, wo alles steht. Nichts geht ohne dein OK raus. |
| Gletscher | `v2/kundin.png` | Für deine Kunden | Gut aufgehoben bis zur Wartung. | Antwort in Minuten. Sie wissen immer, wer wann kommt. |
| Sonnenlicht | `v2/buero.png` | Für dein Team | Weniger Monotonie, mehr wertvolle Arbeit. | Berichte per Chat. Jeder erhält kompetente Unterstützung. |

Alt texts from the PDF.

### 3 · Die acht

H2 „Einer für jede Aufgabe.“ (Claude's proposal.)

Grid: 4 per row from `lg`, 2 from `sm`, 1 on a phone. All cards in a row have the same height (grid stretch). Each card:

```
┌──────────────────┐
│  [robot cut-out  │  picture field (light colour), robot on transparent bg
│   on the field]  │
├──────────────────┤
│ DIGITALE ASSISTENZ  kicker, small caps
│ Vertrieb         │  the job as the big word (800, tight)
│ „Ich beantworte  │  the quote (bold)
│  jede Anfrage …“ │
│ ✓ Antwort in Min.│  three ticks, amber ✓, hairline between
│ ✓ Termine …      │
│ ✓ Kein Angebot … │
└──────────────────┘
```

**Change (Ajdin 2026-12-01, after the first localhost look):** the cards drop the quote (the sentence each assistant says about itself); kicker, job and the three ticks only. The quote column below is no longer used.

Order follows a job from the ad to the aftercare, then the team, then the owner (Claude's call):

| # | Big word | Kicker | Quote (PDF) | Ticks (PDF) | Picture (from `cast/frei/`) | Text field |
|---|---|---|---|---|---|---|
| 1 | Marketing | Digitale Assistenz | „Ich schreibe deine Beiträge und Anzeigen und schaue, was wirklich Anfragen bringt.“ | Beiträge aus fertigen Aufträgen · Anzeigen jeden Tag geprüft · Online erst nach deinem Ja | szene-iskra | Tiefes Wasser |
| 2 | Vertrieb | Digitale Assistenz | „Ich beantworte jede Anfrage in Minuten und kümmere mich um jeden neuen Kunden.“ | Antwort in Minuten · Termine von selbst gebucht · Kein Angebot vergessen | szene-henri | Gletscher |
| 3 | Buchhaltung | Digitale Assistenz | „Ich kümmere mich um deine Zahlen: Angebote, Rechnungen und Zahlungen.“ | Kein Abtippen mehr · Zahlungen im Blick · Belege komplett für den Steuerberater | szene-nora | Petrol |
| 4 | Büro | Digitale Assistenz | „Ich behalte für alle den Durchblick, auch wenn es stressig wird.“ | Postfach sortiert und verteilt · Neuer Plan am Krankheitstag · Auftrag direkt aufs Handy | master-rada | Sonnenlicht |
| 5 | Projektdoku | Digitale Assistenz | „Ich dokumentiere jeden Auftrag sorgfältig, damit nichts verloren geht.“ | Berichte und Fotos per Chat · Alles am richtigen Auftrag · Keine Zusatzarbeit geht verloren | szene-edib | Tiefes Wasser |
| 6 | Kundenservice | Digitale Assistenz | „Ich betreue jeden Kunden, damit er sich von der Unterschrift bis zur Wartung gut aufgehoben fühlt.“ | Willkommen nach der Unterschrift · Am Vortag: wer kommt wann · Bewertung und Wartung im Blick | szene-mila | Gletscher |
| 7 | Personal | Digitale Assistenz | „Ich begleite jeden im Team vom ersten Tag an, damit er sich aufs Wichtige konzentrieren kann.“ | Bewerbungen sofort bestätigt · Unterlagen vor dem ersten Tag · Fristen und Nachweise im Blick | master-alma | Petrol |
| 8 | Für dich | Dein digitaler Assistent | „Mit mir weißt du jederzeit, wo dein Betrieb gerade steht.“ | Morgens Überblick, abends Abschluss · Alle Freigaben an einem Ort · Fragen per Sprachnachricht | master-odin | Honig/amber (stands out, as on today's page) |

- **Colours (Claude's call after the builder check):** the text-field colour is fixed data per card (last column of the table), independent of breakpoint. It alternates dark, light along the order, so side-by-side cards always differ; with 4 or 2 columns the grid reads as dark and light columns, which is intended. Picture fields: Sonnenlicht behind a dark text field, Gletscher behind a light one and behind card 8.
- The kicker is gender-neutral („Digitale Assistenz“) because without names the PDF's Assistent/Assistentin split has nothing to hang on (Claude's call).
- Card 8 sits last and looks different, so the Inhaber-Assistent reads as the one on top of the others. No word like „inklusive“ or „Bonus“.
- Alt text per card: „Digitale Assistenz für <Job> bei der Arbeit“; card 8: „Dein digitaler Assistent“.
- Image files are named by job (`public/images/assistenten/marketing.webp` …), never by robot name.

### 4 · Du hast das letzte Wort.

Two cards side by side (stacked on a phone), as PDF page 13:

- Left, light card: a phone message card
  - From line: „Dein Assistent · 6:12“ (the PDF's „Odin“ replaced)
  - Message: „Kevin ist krank. Vorschlag: Luka übernimmt die Wärmepumpe bei Maier, die Wartung bei Huber rückt auf Donnerstag.“
  - Small: „Mit dabei: neuer Tagesplan, Nachricht an Huber, Nachricht an Familie Maier.“
  - Three non-clickable pills: „Jetzt senden“ (dark), „Später senden“ (sand), „Ändern“ (outline). They show what the owner would see, so they stay readable text: plain spans, no buttons, no links.
- Right, Tiefes Wasser card: H2 „Du hast das letzte Wort.“ and three ticks:
  - Nichts geht ohne dein OK raus. Du bestimmst auch, wann.
  - Deine Daten bleiben bei dir. Die Assistenten verarbeiten sie innerhalb der EU.
  - Sie arbeiten direkt in deinen Programmen: E-Mail, Kalender, Kunden, Aufträge und Buchhaltung.
  - Fine print: „Kunden bekommen jede Nachricht im Namen deines Betriebs. Automatische Antworten sind als automatisch gekennzeichnet.“

### 5 · Fang mit einem an.

As PDF page 14, on a Gletscher band:

- H2 „Fang mit einem an.“
- Line: „Wir starten dort, wo dich die Arbeit am meisten Zeit kostet.“
- Button: „Erstgespräch buchen“ → `/kontakt?src=agenten` (existing `kontaktHref` + `CHECK_CTA.directLabel`). The close is the Erstgespräch, not the Prozess-Check (Ajdin 2026-12-01: „at the end lead them to booking a meeting“).
- **Source pass-through (Claude's call after the builder check):** hero and close buttons pass the visitor's own `?src=` on (e.g. `?src=linkedin` from a post or the film), falling back to `agenten` when there is none, so LinkedIn bookings stay measurable. Same pattern as `src/components/vorlagen/SrcLink.tsx` (client `useSearchParams` + `withSrc`, wrapped in `<Suspense>`, the page stays static; the server render shows the `agenten` fallback).
- Next to the button: Ajdin's small round portrait and „Ajdin Dzafic“ (the site's rule: a real face at the decision point; Claude's call to carry it into the PDF-style close).
- Below: the row of all eight robots (`cast/reihe/harmonie.png`, the version without names, on a Sonnenlicht strip). Alt: „Die acht digitalen Assistenten nebeneinander“.

This replaces the site-wide `ClosingCta` on this page only.

## Data and code shape

- `src/lib/kiAgenten.ts` keeps `KI_AGENTEN_PATH`, `KI_AGENTEN.title` („KI-Agenten“) and `KI_AGENTEN.line`, now „Acht digitale Assistenten nehmen deinem Team die stressige Arbeit ab.“ (menu blurb, ≤ 90 chars). All copy above lives here. `metaDescription`: „Acht digitale Assistenten für deinen Betrieb: Marketing, Vertrieb, Buchhaltung, Büro, Projektdoku, Kundenservice, Personal und einer für dich.“
- New section components for this page under `src/components/ki-agenten/`. `AgentenBlock` and `AgentenKreis` (only used here) are deleted with their tests; `WarumBlock` stays (used by other pages), just not on this page.
- Images: PNG sources converted to WebP into `public/images/assistenten/` (8 robots, team, 3 v2 pictures, the row). `next/image` with sizes per grid. The `cast/frei/` cut-outs carry a faint haze: set alpha below 50 to fully transparent while converting, as `render_team.py` does.
- ⚠ Deleting `AgentenKreis`: keep the `agenten-puls` keyframes in `globals.css`, `src/components/home/GruendeKreis.tsx` uses them too.
- JSON-LD breadcrumb stays.

## Tests (TDD, vitest, as in the repo)

- Data: eight assistants in the order above, three ticks each, exactly one top-floor card (Für dich, last); no price; no client names; every image path exists in `public/`.
- **Name guard:** the serialized page data and the rendered page contain none of Hilario, Amabel, Rada, Mirna, Odmor, Nehira, Iskra, Edib, Henri, Hugo, Alma, Mila, Odin, Nora, and no „HARMONIE“ (case-insensitive for HARMONIE; whole words for names). Image paths too.
- Punctuation guard on all copy: no U+2013/U+2014, no ASCII `"` in German text, no „, und“.
- Page: H1 is the hero sentence; H2s in order („Wenn alles ineinandergreift.“, „Einer für jede Aufgabe.“, „Du hast das letzte Wort.“, „Fang mit einem an.“); hero and close each link to `/kontakt?src=agenten` without an incoming src, and to `/kontakt?src=linkedin` with `?src=linkedin`; the approval pills are not links or buttons; metadata title/description/canonical.
- Existing `leistungenPages` and sitemap tests keep passing.

## Left to the builder

- Exact Tailwind classes, font sizes per breakpoint, spacing, how the cut-outs sit in their fields (bottom-aligned, padding).
- WebP quality and widths.
- Whether the colour fields reuse existing tokens (they do exist: `vrelo-petrol`, `tiefes-wasser`, `gletscher`, `sonnenlicht`, `amber`, `honig`).

## Claude's calls, for Ajdin to check

- H2 „Einer für jede Aufgabe.“ for the grid.
- Order of the eight (along a job, then Personal, then Für dich).
- „Digitale Assistenz“ as one neutral kicker; „Für dich“ as the Inhaber-Assistent's big word.
- Hero button „Erstgespräch buchen“ (the PDF cover had none).
- Ajdin's portrait in the close.
- „Warum ich“ section dropped from this page.
- Card colours as fixed data, alternating dark and light (grid reads as columns).
- Buttons pass the visitor's `?src=` on, fallback `agenten`.
