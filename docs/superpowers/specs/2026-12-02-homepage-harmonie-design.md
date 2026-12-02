# Homepage: the film, the owner's relief, the eight assistants

Design, 2026-12-02 (Ajdin + Claude). Status: approved by Ajdin 2026-12-02.

> **Changes after the first look (Ajdin 2026-12-02, they replace the texts below):** no sub line in the hero · „Es ist mehr Arbeit vorhanden als Menschen.“ · „Die laufenden Kosten bleiben im zweistelligen Bereich pro Monat.“ instead of server + KI-Nutzung · no „Betrieb meines Vaters“ and no small line under Mirsad's quote on the homepage (the family tie stays on `/referenzen`) · Alen's quote ends on „Ich muss nicht mehr an alles denken.“ · no guarantee link on the card · one more line for the owner's pain under the first heading: „Jeder braucht etwas von dir. Was liegen bleibt, nimmst du mit nach Hause.“ (Claude's proposal).
>
> **Second round (Ajdin 2026-12-02):** „Es ist mehr Arbeit vorhanden als Mitarbeiter.“ with only „Und wenn alle Stellen besetzt sind? …“ below it, in honig · no „Jede Aufgabe für sich …“, no „Dein Team hat den Rücken frei …“, no „Automatisch läuft nur …“ on the homepage · „Zusammen bringen sie dir HARMONIE.“ marked in amber under „Für jede Abteilung einer.“ · guarantee text on the homepage: „Der erste Assistent läuft zwei Wochen nach dem Onboarding. Wenn nicht, …“, in Fraunces and petrol.
>
> **Third round (Ajdin 2026-12-02):** „Zusammen bringen sie dir HARMONIE.“ is the big centred heading of the eight (HARMONIE marked in amber), „Für jede Abteilung einer.“ is gone · Iskra: „Aus Beiträgen werden Aufträge.“ · the button on the OK card is vertically centred.
>
> **Fourth round (Ajdin 2026-12-02):** guarantee „Das erste Ergebnis läuft zwei Wochen nach dem Onboarding. …“ (the old promise) · the amber quote card is Alen's „Ich muss nicht mehr an alles denken.“ instead of Mirsad's, and that sentence is gone from his longer quote · „Die laufenden Kosten sind ein Bruchteil der Gehaltskosten.“
>
> **Critique, first wave (2026-12-02, Ajdin: „add the suggestions“):** beside the first button „30 Minuten, kostenlos.“ and the guarantee's title · eyebrow „Digitale KI-Assistenten für deinen Betrieb“ · new block after the eight: MDZ's Telegram assistant as a clip („Du sagst es. Der Assistent erledigt es.“) · new block before the steps: Ajdin's photo and two sentences („Du sprichst mit dem, der es baut.“), which also carry „Prozessautomatisierung“ and „Regensburg“ · the family tie is back on the MDZ card (UWG §5a) · own meta description · on phones the film's captions repeat as text under it. Open for the second wave: the design details of the critique.
>
> **Second wave (Ajdin 2026-12-02: „Harmonie is not that clear and it comes up twice“):** Harmonie is said once, at the eight, with what it means („Dein Arbeitsalltag läuft. Dein Kopf ist frei.“, below it „Ihre Anfangsbuchstaben ergeben das Wort.“); the section before is now „Helfer, die zu deinem Betrieb passen.“ and has no robots · the eight share one card colour and one initial colour · each phone message fits its task · step 3 names the fixed-price offer and the onboarding · four FAQ entries before the close, the cost question as a link (no price here) · every call button amber and 44 px high, text links and burger 44 px. Then: the poster is the film's first frame, the pain cards stand in two columns on phones, phone spacing tightened. Left as they are: the guarantee card's two texts (Ajdin's wording), „Es ist mehr Arbeit vorhanden als Mitarbeiter.“, the film's controls, the footer line.

## Intent

The homepage tells one story to the owner of a business: there is more work than people, the small manual tasks eat the day, and eight digital assistants take that load off him and his team. It opens with the HARMONIE film and ends on booking a 30-minute Erstgespräch. It wears the look of `/leistungen/ki-agenten` (team-PDF cards, our fonts and colours). It is the first page of the site relaunch; the others follow later, one by one.

Why: Vrelo needs booked conversations. Today the homepage sends every visitor to `/vorlagen` and never shows the assistants.

## Goals

- Ajdin's order: film + text → pain → problem → solution (Harmonie) → eight short cards by department → references → „Fang mit einem an.“
- Three additions he approved (2026-12-02): an owner's quote next to the solution, the OK promise under the cards, three steps + the 2-week guarantee before the close.
- Focus on **relief** for the owner and his team: always there, work the way the team works, no additional salary.
- One main action: „Erstgespräch buchen“ → `/kontakt`.
- First version on localhost. Nothing goes to `main` without Ajdin's OK for that push.

## Non-goals

- Other pages keep their content and their own buttons. `/leistungen/ki-agenten` keeps its picture hero (the film can go there later).
- No new film material. Film v19 is final (Ajdin 2026-12-02).
- No new texts about the service doors, the tool list or the six reasons: these sections leave the homepage. Doors and reasons have their counterparts on `/leistungen` and `/faq`. The long tool list exists nowhere else: it goes, four names stay as examples in section 4 (Claude's call).

## Anti-goals (it has failed if)

- It reads as „instead of hiring“ or as replacing staff. The eight help the team that is there and the person who is still being looked for.
- Anything reads as if it goes out without the owner's OK.
- The owner's assistant (Odmor) reads as included or as a bonus.
- It claims „keine monatlichen Kosten“ or names a Vrelo price.
- Results that only MDZ or Velp had read as results of the eight assistants.
- The page feels like the old water sections with robots pasted in.

## Constraints

- German copy: „…“ (U+201E/U+201C), no Gedankenstrich (U+2013/U+2014), no comma before „und“, du-form, generic masculine, no hype words. Never structure labels such as „Das Problem“ or „Die Lösung“ as text on the page. Check bytes after writing.
- „Nichts geht ohne dein OK raus.“ is always followed by „Automatisch läuft nur, was du vorher freigegeben hast.“
- Mirsad is Ajdin's father: the family tie stands wherever MDZ stands.
- Server cost only as „rund 30 €“. Data only „innerhalb der EU“.
- The film keeps its „KI-generiertes Video“ mark (bottom right, whole length) and shows no robot names.
- The film overrides two site rules on purpose, for this hero only (Ajdin 2026-12-02): „no video in the hero“ and „no generated people“.
- Must work at 320 px, with reduced motion, by keyboard, and with text contrast AA.

## Approaches

1. **Replace the homepage sections in place, reusing the KI-Agenten blocks (chosen).** Same URL, title and structured data. New sections in the PDF look, shared card, colour and button code.
2. A new landing page beside the old homepage. Dropped: LinkedIn already has `/leistungen/ki-agenten`, and two homepages would tell two stories.
3. Keep the water sections and only swap texts and the hero. Dropped: not the design Ajdin asked for.

## The page, section by section

**Look (Ajdin 2026-12-02):** like the team PDF and the KI-Agenten page. The page itself stays blank paper, colour sits only in the cards, pictures sit inside cards (robots, the film). No full-width photo backgrounds. The water pictures leave the homepage; the other pages keep theirs until they are reworked; pictures nothing uses any more are deleted. The founder photo stays.

Background Papier throughout, width `max-w-6xl`, 22 px cards in the PDF colour fields, headlines in Plus Jakarta Sans 800.

### 1 · Hero: the film

```
DIGITALE ASSISTENTEN FÜR DEINEN BETRIEB
Mehr Arbeit als Leute? Hol dir acht Helfer dazu.             (H1)
Acht digitale Assistenten entlasten dich und dein Team,
in jeder Abteilung.
[ Erstgespräch buchen ]

┌────────────────────────────────────────────────┐
│ Film, 16:9, full width, rounded                │
└────────────────────────────────────────────────┘
[ Mit Ton ansehen ]              KI-generiertes Video
```

- The film starts by itself without sound once it is in view and repeats. „Mit Ton ansehen“ starts it from the beginning with sound and the button disappears. The browser's own video controls (pause, sound, full screen) are there the whole time. So that they cover neither the button nor the mark in the film, the button stands under the film and „KI-generiertes Video“ is repeated there as text (Claude's call).
- Text stands above the film, never on it: the film has its own captions.
- The poster (the eight robots in a row, still from 0:56) loads first; the film file loads only when needed.
- Reduced motion: the poster stays, nothing starts by itself, the button plays the film.
- Source: `Knowledge/marketing/cast/video/film-real/out/harmonie-real-v19.mp4` (in the HQ folder, outside this repo). Web version: 1280 px wide, about 4 MB, **without the end card** (last 1.7 s): the card names `vrelo-ki.de/prozess-check`, and here the visitor should book. The sound fades out at the new end.

### 2 · The day

```
Der Tag geht für Kleinkram drauf.                            (H2)
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Dieselben    │ │ Kunden       │ │ Den Plan     │ │ Abends       │
│ Daten zweimal│ │ vertrösten,  │ │ umwerfen,    │ │ Rechnungen   │
│ eintippen.   │ │ die auf ein  │ │ weil jemand  │ │ schreiben.   │
│              │ │ Angebot      │ │ krank ist.   │ │              │
│              │ │ warten.      │ │              │ │              │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
Jede Aufgabe für sich ist klein. Zusammen sind es Stunden.
```

Above each sentence a small phone message in the style of the film, in HTML (Claude's call: it gives the cards a picture without photos): „Aus dem Team: Hast du kurz Zeit?“ · „Neue E-Mail: Wo ist das Angebot?“ · „Herr Maier: Wann kommt der Monteur?“ · „Rechnung offen: Zahlung seit 14 Tagen fällig“.

### 3 · More work than people

Two cards side by side, right under section 2.

- Large card (Tiefes Wasser):
  - H2: „Es ist mehr Arbeit da als Menschen.“
  - „Die Stelle im Büro ist ausgeschrieben. Die Arbeit wartet nicht, bis jemand anfängt.“
  - „Und wenn alle Stellen besetzt sind? Solange alles von Hand läuft, bleibt es zu viel.“
- Number card (Sonnenlicht):
  - „36 %“
  - „der Unternehmen können offene Stellen zumindest teilweise nicht besetzen.“
  - Link: „DIHK-Fachkräftereport 2025/2026, Umfrage unter fast 22.000 Unternehmen“ → `https://www.dihk.de/de/newsroom/dihk-legt-fachkraeftereport-2025-2026-vor-159712`

Checked 2026-12-02 in the report itself (PDF, December 2025, page 4) and on the linked DIHK page: „36 Prozent der fast 22.000 antwortenden Unternehmen können offene Stellen zumindest teilweise nicht besetzen, weil sie kein passendes Personal finden.“ The words „zumindest teilweise“ stay. No 2026/2027 report found yet; the last one came out on 19 December, so update the number when the new one is out.

### 4 · Harmonie bei der Arbeit

H2: „So fühlt sich Harmonie bei der Arbeit an.“
Lead: „Dein Team hat den Rücken frei. Du hast abends den Kopf frei.“

Three cards, each with one robot:

| Card | Text | Robot |
|---|---|---|
| **Immer da.** | „Auch abends, am Wochenende und wenn jemand krank ist.“ | Mirna (Kundenservice) |
| **Sie arbeiten, wie ihr arbeitet.** | „In euren Programmen, nach euren Abläufen, so wie es dein Team am liebsten hat. Zum Beispiel mit Outlook, HubSpot, DATEV oder Lexware Office.“ | Rada (Büro) |
| **Kein zusätzliches Gehalt.** | „Du zahlst einmal den Aufbau. Laufend kommen der Server mit rund 30 € im Monat und die KI-Nutzung dazu.“ | Nehira (Buchhaltung) |

Below, a wide quote card (Gletscher):
„Endlich kann ich, wenn ich nach Hause komme, wirklich Feierabend machen.“
Mirsad Dzafic, MDZ Hausmeisterservice · Betrieb meines Vaters
Small line: „Seine Büroarbeit erledigt er heute unterwegs per Chatnachricht.“

The quote is the unchanged second sentence of his approved quote in `referenzen.ts`.

### 5 · One helper for each department

H2: „Für jede Abteilung einer.“

Eight small cards in HARMONIE order, four per row (two on a phone), robot, name with coloured initial, department, one line:

| Name | Department | Line |
|---|---|---|
| Hilario | Vertrieb | Kein Angebot bleibt liegen. |
| Amabel | Personal | Vor dem ersten Tag ist alles bereit. |
| Rada | Büro | Postfach und Plan sind sortiert. |
| Mirna | Kundenservice | Kunden wissen, wer wann kommt. |
| Odmor | Für dich | Du weißt, wo alles steht. |
| Nehira | Buchhaltung | Kein Abtippen mehr. |
| Iskra | Marketing | Aus Aufträgen werden Beiträge. |
| Edib | Projektdoku | Fotos landen am richtigen Auftrag. |

Link under the cards: „Das übernehmen die acht im Detail“ → `/leistungen/ki-agenten`.

Then a wide card (Petrol):
**„Nichts geht ohne dein OK raus.“** „Automatisch läuft nur, was du vorher freigegeben hast. Deine Daten verarbeiten die Assistenten innerhalb der EU.“
Button „Erstgespräch buchen“.

### 6 · References

H2: „So läuft es in echten Betrieben.“ (as today)

Two cards from `referenzen.ts`, in the new look:

- MDZ Hausmeisterservice · Regensburg · Betrieb meines Vaters: „Das Büro läuft per Sprachnachricht.“, large „2 Std./Tag“, „Büroarbeit weniger“.
- Velp · Videoagentur · Regensburg: „Vom Angebot bis zum Kundenordner läuft alles von selbst.“, Alen's approved quote with his name.

Link: „Beide Projekte im Detail ansehen“ → `/referenzen`.

### 7 · How we start

H2: „So fangen wir an.“

1. **Gespräch.** „30 Minuten, kostenlos. Du erzählst, was jeden Tag liegen bleibt.“
2. **Fahrplan.** „Ein bis zwei Werktage später hast du ihn, kostenlos. Er gehört dir, auch ohne mich.“
3. **Dein erster Assistent.** „Ich baue ihn für deinen Betrieb und richte ihn ein. Du musst nichts lernen.“

Guarantee card (Honig), texts only from `GARANTIE`: „Erste Ergebnisse in 2 Wochen. Sonst Geld zurück.“, the explanation, the link „So funktioniert die Garantie“.

### 8 · Close

The `Abschluss` block of the KI-Agenten page with its texts: „Fang mit einem an.“ · „Wir starten dort, wo dich die Arbeit am meisten Zeit kostet.“ · button · Ajdin's photo · the eight in a row.

## Header, on every page

- Button: „Kostenlose Vorlagen ansehen“ → **„Erstgespräch buchen“** (`/kontakt?src=header`; a visitor's own `?src=linkedin` is passed on, Claude's call), short form on phones: „Erstgespräch“. Desktop, phone header and phone menu.
- „Vorlagen“ becomes a menu entry (`/vorlagen`), between Leistungen and Referenzen. It then also shows in the footer, which reads the same list (Claude's call; replaces the 2026-11-12 rule, whose reason was the Vorlagen button on every page).
- Buttons inside the other pages still go to `/vorlagen` until that page is reworked.

## What leaves the homepage

The old hero with „Prüfen. Bauen. Läuft.“, the water backgrounds, the three service doors, the tool list, the ring with the six reasons, the Merak sunset close. Files that nothing else uses are deleted. The Merak-Effekt stays on the other pages.

## Left to the builder

- Colour field per card, spacing, exact sizes; reuse `felder.ts`, `KontaktButton`, `Abschluss`, the robot pictures.
- Whether the short cards are a variant of `AssistentenRaster` or their own small component.
- One copy file for the homepage, with tests for the rules above (quotes, dashes, forbidden names, the OK promise, the family tie, no price except „rund 30 €“, the DIHK wording and link).
- Page title and meta description stay as they are (search terms „KI- und Prozessautomatisierung Regensburg“).
- The `?src=` slugs that exist: `home-hero` (hero), `home-weg` (after the cards), `home-close` (close). A visitor's own `?src=linkedin` is passed on, as on the KI-Agenten page.
- Update `CLAUDE.md`, `docs/pages.md` and the KI label note: the main button rule, the hero film, the homepage order.

## Film licence (read 2026-12-02, not legal advice)

- Higgsfield (terms of 2026-10-23): commercial use allowed on every plan.
- ElevenLabs music (terms of 2026-10-09): online commercial use allowed on every plan; film, TV and radio are excluded. So the film is for our website and social media, never for cinema, TV or radio.
- Kling (API terms of 2026-04-21, § 6.4): commercial use „is not restricted“.
- Not written down anywhere: how ElevenLabs' and Kling's rights pass through Higgsfield to us. Small remaining risk; a written answer from Higgsfield support would close it.
