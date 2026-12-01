# KI-Agenten: the eight assistants — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `/leistungen/ki-agenten` as the eight unnamed digital assistants in the HARMONIE-PDF look, ending on the Erstgespräch.

**Architecture:** All copy and per-card data live in `src/lib/kiAgenten.ts`; five server section components under `src/components/ki-agenten/` render it; one small client component passes the visitor's `?src=` into the Erstgespräch link. The old ring (`AgentenBlock`, `AgentenKreis`) is deleted.

**Tech Stack:** Next.js 16 (App Router), Tailwind v4 tokens from `globals.css`, `next/image`, vitest + Testing Library, Python/Pillow for the one-off image conversion.

**Spec:** `docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md` (read it; it holds every German string).

## Global Constraints

- No robot name and no „HARMONIE“ anywhere: copy, alt text, file names. Names guarded: Hilario, Amabel, Rada, Mirna, Odmor, Nehira, Iskra, Edib, Henri, Hugo, Alma, Mila, Odin, Nora.
- German copy: „…“ quotes, no U+2013/U+2014, no „, und“, du-form; every string passes `findCopyIssues` from `src/lib/ratgeberCopy.ts`. After writing German, check bytes (`grep -c '„'`), the Edit tool can downgrade quotes.
- No price, no client names, no numbers or results.
- Keep exports `KI_AGENTEN_PATH`, `KI_AGENTEN.title` („KI-Agenten“), `KI_AGENTEN.line` (read by `leistungenPages.ts:309`, `sitemap.ts`).
- Tailwind classes must be static strings: map a colour key to a class with a lookup object, never build `bg-${x}`.
- Keep the `agenten-puls` keyframes in `globals.css` (used by `src/components/home/GruendeKreis.tsx`).
- Data location wording only „innerhalb der EU“.
- Nothing is pushed; Ajdin reviews on localhost first.

## Review Focus

1. A visitor arriving with `?src=linkedin` must book with `src=linkedin`; a junk `?src=<x y>` must fall back to `agenten` (Task 2 test).
2. A name leaking through an alt text or image path, not only through copy (Task 1 test covers data, Task 4 test covers the rendered DOM).
3. Phone width 375 px: no horizontal scroll, cards stack, robot pictures not cropped (Task 5 visual check).
4. Equal card height in a row of four with the longest quote (Kundenservice) (Task 5 visual check at 1280 px).
5. The Leistungen menu still lists KI-Agenten with the new blurb (existing `leistungenPages` tests, Task 4 full run).

---

### Task 1: Images and data

**Files:**
- Create: `scripts/assistenten-bilder.py`, `public/images/assistenten/*.webp` (13 files)
- Modify: `src/lib/kiAgenten.ts` (full rewrite), `src/lib/kiAgenten.test.ts` (full rewrite)

**Interfaces:**
- Produces:
  ```ts
  export const KI_AGENTEN_PATH = "/leistungen/ki-agenten";
  export type Feld = "tiefes-wasser" | "vrelo-petrol" | "gletscher" | "sonnenlicht" | "honig";
  export type Assistent = {
    id: "marketing" | "vertrieb" | "buchhaltung" | "buero" | "projektdoku" | "kundenservice" | "personal" | "inhaber";
    job: string; kicker: string; zitat: string; haken: [string, string, string];
    bild: string; alt: string; feld: Feld; bildFeld: "gletscher" | "sonnenlicht"; oberste?: true;
  };
  export type Ergebnis = { label: string; claim: string; text: string; bild: string; alt: string; feld: Feld };
  export const KI_AGENTEN: {
    title: string; line: string; metaDescription: string; src: CheckSrc;
    hero: { eyebrow: string; bild: string; alt: string; zahl: string; zahlText: string; ziel: string };
    ergebnisse: { heading: string; karten: [Ergebnis, Ergebnis, Ergebnis] };
    assistenten: { heading: string; liste: Assistent[] };
    letztesWort: { heading: string; von: string; nachricht: string; dabei: string; knoepfe: [string, string, string]; versprechen: [string, string, string]; klein: string };
    abschluss: { heading: string; lead: string; reihe: string; reiheAlt: string };
  };
  ```
  The H1 is `KI_AGENTEN.line`.

- [ ] **Step 1: Convert the images.** `scripts/assistenten-bilder.py` (Pillow, run once, committed for re-runs): source root `C:/Users/ajdin/Vrelo/Knowledge/marketing/cast/`. Robots from `frei/`: marketing←szene-iskra, vertrieb←szene-henri, buchhaltung←szene-nora, buero←master-rada, projektdoku←szene-edib, kundenservice←szene-mila, personal←master-alma, inhaber←master-odin; set alpha < 50 to 0, trim to the alpha bounding box, max 900 px tall, WebP with alpha, quality 82. Photos: `v2/team.png`→`team.webp` (max 1600 wide), `v2/inhaber.png`→`fuer-dich.webp`, `v2/kundin.png`→`fuer-kunden.webp`, `v2/buero.png`→`fuer-team.webp` (max 900 wide), `reihe/harmonie.png`→`reihe.webp` (max 2000 wide, keep alpha). All into `public/images/assistenten/<id>.webp`.
  Run: `python scripts/assistenten-bilder.py && ls public/images/assistenten` → 13 files, each under 300 KB.

- [ ] **Step 2: Write the failing tests** in `src/lib/kiAgenten.test.ts`:
  - `keeps the menu fields`: `KI_AGENTEN_PATH === "/leistungen/ki-agenten"`, `title === "KI-Agenten"`, `line === "Acht digitale Assistenten nehmen deinem Team die stressige Arbeit ab."`, `line.length <= 90`, `src === "agenten"`.
  - `lists the eight in job order`: `liste.map(a => a.id)` equals `["marketing","vertrieb","buchhaltung","buero","projektdoku","kundenservice","personal","inhaber"]`; `job`s equal `["Marketing","Vertrieb","Buchhaltung","Büro","Projektdoku","Kundenservice","Personal","Für dich"]`; every `haken.length === 3`; only `inhaber` has `oberste`, `feld === "honig"`, `kicker === "Dein digitaler Assistent"`; the other seven have `kicker === "Digitale Assistenz"`.
  - `alternates the card colours`: `feld`s equal `["tiefes-wasser","gletscher","vrelo-petrol","sonnenlicht","tiefes-wasser","gletscher","vrelo-petrol","honig"]`; `bildFeld` is `"sonnenlicht"` where `feld` is dark, else `"gletscher"`.
  - `points every picture at a file`: every `bild` (hero, ergebnisse, liste, reihe) starts with `/images/assistenten/` and `existsSync(join(process.cwd(),"public",bild))`.
  - `names no robot and no HARMONIE`: `JSON.stringify(KI_AGENTEN)` does not match `/\b(Hilario|Amabel|Rada|Mirna|Odmor|Nehira|Iskra|Edib|Henri|Hugo|Alma|Mila|Odin|Nora)\b/` nor `/harmonie/i`.
  - `holds no price and no client`: no match for `/€|Euro|\d+\s?EUR/` or `/MDZ|Velp|Zilk|Schmid/`.
  - `uses the spec's copy`: spot-check `letztesWort.von === "Dein Assistent · 6:12"`, `abschluss.heading === "Fang mit einem an."`, `ergebnisse.heading === "Wenn alles ineinandergreift."`, `assistenten.heading === "Einer für jede Aufgabe."`, `letztesWort.versprechen[1]` contains `"innerhalb der EU"`.
  - `passes the German copy guards`: every string leaf of `KI_AGENTEN` (walk the object) gives `findCopyIssues(s)` `[]`.

- [ ] **Step 3: Run** `npx vitest run src/lib/kiAgenten.test.ts` → FAIL (old shape).

- [ ] **Step 4: Rewrite `src/lib/kiAgenten.ts`** with the interface above and every string verbatim from the spec (hero, the three Ergebnis rows, the eight-row table, Letztes Wort, Abschluss, metaDescription). Alt texts: robots „Digitale Assistenz für <Job> bei der Arbeit“, inhaber „Dein digitaler Assistent“; hero „Acht digitale Assistenten als Team an einer klaren Quelle“; ergebnisse from the spec; reihe „Die acht digitalen Assistenten nebeneinander“. Header comment: purpose, spec link, the no-names rule.

- [ ] **Step 5: Run** `npx vitest run src/lib/kiAgenten.test.ts` → PASS; `grep -c '„' src/lib/kiAgenten.ts` > 0.

- [ ] **Step 6: Commit** `feat(ki-agenten): eight assistants data and pictures`.

### Task 2: Erstgespräch button that keeps the source

**Files:**
- Create: `src/components/ki-agenten/KontaktButton.tsx`, `src/components/ki-agenten/KontaktButton.test.tsx`

**Interfaces:**
- Consumes: `kontaktHref`, `withSrc`, `CHECK_CTA.directLabel`, `CheckSrc` from `@/lib/prozessCheckCta`; `CTAButton`.
- Produces: `export function KontaktButton({ src, tone, variant }: { src: CheckSrc; tone?: "papier" | "dark" | "petrol"; variant?: "primary" | "inverse" }): JSX.Element` — server component that renders `<Suspense fallback={<CTAButton href={kontaktHref(src)} …>}>` around an inner `"use client"` part reading `useSearchParams()` and linking to `withSrc(kontaktHref(src), params?.get("src"))`. Label `CHECK_CTA.directLabel`. Put the client part in `KontaktButtonClient.tsx` (same folder).

- [ ] **Step 1: Write the failing tests** (mock `next/navigation` `useSearchParams` as in `src/components/kontakt/SchedulerFromUrl.test.tsx`):
  - no param → link `href === "/kontakt?src=agenten"`, text „Erstgespräch buchen“.
  - `src=linkedin` → `"/kontakt?src=linkedin"`.
  - `src="<x y>"` → `"/kontakt?src=agenten"`.
- [ ] **Step 2: Run** `npx vitest run src/components/ki-agenten/KontaktButton.test.tsx` → FAIL.
- [ ] **Step 3: Implement** both files.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat(ki-agenten): Erstgespräch button keeps the visitor's src`.

### Task 3: The five sections

**Files:**
- Create in `src/components/ki-agenten/`: `felder.ts`, `AgentenHero.tsx`, `ErgebnisKarten.tsx`, `AssistentenRaster.tsx`, `LetztesWort.tsx`, `Abschluss.tsx`, `sections.test.tsx`

**Interfaces:**
- Consumes: Task 1 types and `KI_AGENTEN`; Task 2 `KontaktButton`; `portraits.sitzend` from `@/lib/portraits`.
- Produces (each takes its slice of `KI_AGENTEN` as props, plus `src` where it has a button):
  - `felder.ts`: `export const FELD: Record<Feld, { bg: string; text: string; muted: string; dark: boolean }>` with static Tailwind classes (`bg-tiefes-wasser`/`text-papier`, `bg-vrelo-petrol`/`text-papier`, `bg-gletscher`/`text-tiefes-wasser`, `bg-sonnenlicht`/`text-tiefes-wasser`, `bg-honig`/`text-tiefes-wasser`).
  - `AgentenHero({ hero, titel, src })` — the only `<h1>` (`titel` = `KI_AGENTEN.line`), eyebrow, `KontaktButton`, picture card + petrol „8“ card side by side from `md`, stacked below.
  - `ErgebnisKarten({ ergebnisse })` — `<h2>`, three cards `md:grid-cols-3`.
  - `AssistentenRaster({ assistenten })` — `<h2>`, `<ul>` grid `sm:grid-cols-2 lg:grid-cols-4`, `<li data-assistent={id}>` with picture field on top (`object-contain`, bottom-aligned), kicker, `<h3>` job, quote, `<ul>` of three ticks (amber ✓ via `before:` or a span), `data-oberste` on the inhaber card. Cards `h-full flex flex-col`.
  - `LetztesWort({ letztesWort })` — phone card (spans only, no `<button>`, no `<a>`) + Tiefes Wasser card with `<h2>` and three ticks + fine print.
  - `Abschluss({ abschluss, src })` — Gletscher band, `<h2>`, lead, `KontaktButton`, small round `portraits.sitzend` with „Ajdin Dzafic“, the row picture on a Sonnenlicht strip.
- Look (from the PDF, spec „Goals“): headlines `font-extrabold tracking-[-0.035em] leading-[0.95]`, cards `rounded-[22px]`, kicker `text-xs font-bold uppercase tracking-[0.1em]`, ticks separated by `border-t` hairlines. Sizes and spacing are the implementer's call.

- [ ] **Step 1: Write the failing tests** in `sections.test.tsx` (render each with `KI_AGENTEN` slices, `useSearchParams` mocked to empty):
  - hero: one `h1` with `KI_AGENTEN.line`; text contains „8“ and `hero.ziel`; one link to `/kontakt?src=agenten`.
  - ergebnisse: `h2` „Wenn alles ineinandergreift.“; three `img` with the three alts.
  - raster: eight `[data-assistent]` in the Task 1 order; each has one `h3` equal to its `job` and three tick `li`; only `[data-assistent=inhaber]` has `data-oberste`.
  - letztes wort: `h2` „Du hast das letzte Wort.“; contains „Jetzt senden“, „Später senden“, „Ändern“; the section has no `button` and no `a`.
  - abschluss: `h2` „Fang mit einem an.“; link `/kontakt?src=agenten`; an `img` with `portraits.sitzend.alt`.
- [ ] **Step 2: Run** `npx vitest run src/components/ki-agenten/sections.test.tsx` → FAIL.
- [ ] **Step 3: Implement** the six files.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat(ki-agenten): five sections in the team-PDF look`.

### Task 4: The page, old ring removed

**Files:**
- Modify: `src/app/leistungen/ki-agenten/page.tsx`, `src/app/leistungen/ki-agenten/page.test.tsx` (full rewrite)
- Delete: `src/components/leistungen/page/AgentenBlock.tsx`, `src/components/leistungen/page/AgentenKreis.tsx` and their tests/blocks in `blocks.test.tsx` if any; any CSS used only by them except `agenten-puls`.

**Interfaces:**
- Consumes: Tasks 1 to 3. Page order: `AgentenHero`, `ErgebnisKarten`, `AssistentenRaster`, `LetztesWort`, `Abschluss`, `JsonLd` breadcrumb (unchanged). Metadata unchanged in shape (title, description, canonical).

- [ ] **Step 1: Write the failing page tests:**
  - metadata title/description/canonical as today.
  - `h1` = `KI_AGENTEN.line`; `h2`s in order `["Wenn alles ineinandergreift.","Einer für jede Aufgabe.","Du hast das letzte Wort.","Fang mit einem an."]`.
  - exactly two links to `/kontakt?src=agenten` (hero, close); no „Warum ich“.
  - rendered `container.textContent` plus every `img` `src` and `alt` match neither the name regex nor `/harmonie/i` (same regex as Task 1).
- [ ] **Step 2: Run** `npx vitest run src/app/leistungen/ki-agenten` → FAIL.
- [ ] **Step 3: Rewrite the page, delete the ring files**, `grep -rn "AgentenBlock\|AgentenKreis" src` → nothing.
- [ ] **Step 4: Full checks:** `npm test` all green · `npx tsc --noEmit` clean · `npm run lint` clean · `npm run build` succeeds and lists `/leistungen/ki-agenten` as static (○).
- [ ] **Step 5: Commit** `feat(ki-agenten): the page shows the eight assistants, ring removed`.

### Task 5: Look at it on localhost

- [ ] **Step 1:** `npm run dev` (background) → open `http://localhost:3000/leistungen/ki-agenten`.
- [ ] **Step 2:** Screenshots at 1280 px and 375 px. Check: four equal-height cards per row at 1280; no horizontal scroll at 375; robots not cropped; text contrast readable on every field; `?src=linkedin` changes both button links.
- [ ] **Step 3:** Fix what the screenshots show, re-run `npm test`, commit `fix(ki-agenten): …`.
- [ ] **Step 4:** Hand Ajdin the localhost URL. Do not push.
