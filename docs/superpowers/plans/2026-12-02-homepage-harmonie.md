# Homepage in the PDF look: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native, as for the KI-Agenten page). Steps use checkbox syntax.

**Goal:** Replace the homepage with the film-led story (pain → Harmonie → the eight → proof → first step) and make „Erstgespräch buchen“ the header button everywhere.

**Architecture:** One copy module `src/lib/home.ts`, one small server component per section in `src/components/home/`, one client component for the film. Colours, headline and card classes come from `ki-agenten/felder.ts`, the close from `ki-agenten/Abschluss.tsx`.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4, vitest + RTL, ffmpeg for the film.

**Spec:** `docs/superpowers/specs/2026-12-02-homepage-harmonie-design.md` (all copy is there, word for word)

## Global Constraints

- German copy: „…“, no U+2013/U+2014, no comma before „und“; every string passes `findCopyIssues`.
- „Nichts geht ohne dein OK raus.“ always with „Automatisch läuft nur, was du vorher freigegeben hast.“
- No price except „rund 30 €“; never „keine monatlichen Kosten“; never „statt einstellen“ or „ersetzen“.
- MDZ/Mirsad never without „Betrieb meines Vaters“.
- Page background `bg-papier`, no `SectionBackdrop`; colour only inside cards.
- Title, meta description and JSON-LD of `/` unchanged.
- Nothing is pushed to `main`.

## Review Focus

- The visitor pauses the film, scrolls away and back: it stays paused (Task 2).
- Reduced motion: the film never starts by itself, the button still plays it (Task 2).
- The browser refuses autoplay: no unhandled error, poster and controls stay (Task 2).
- A LinkedIn visitor books through the sticky header: `?src=linkedin` survives (Task 3).
- 320 px and 768 px width: logo, button, burger and seven menu entries fit (Task 5, browser).

### Task 1: Copy module and film files

**Files:** Create `src/lib/home.ts`, `src/lib/home.test.ts`, `scripts/home-film.sh`, `public/video/harmonie.mp4`, `public/video/harmonie.webp`.

**Produces:** `HOME` with `hero{eyebrow,titel,sub,film{mp4,poster,beschreibung,ton,kennzeichnung}}`, `alltag{heading,karten[4]{von,meldung,satz,feld},schluss}`, `mehrArbeit{heading,absaetze[2],zahl,zahlText,quelle{label,href}}`, `harmonie{heading,lead,karten[3]{titel,text,assistent,feld},stimme{text,name,betrieb,klein}}`, `abteilungen{heading,zeilen: Record<Assistent["id"],string>,link{label,href},ok{titel,text}}`, `referenzen{heading,link}`, `start{heading,schritte[3]{titel,text}}`.

- [ ] Test: exact H1 and section headings; DIHK text „zumindest teilweise“ + href; the OK promise pair; `stimme.text` is contained in MDZ's `stimme.text` in `referenzen.ts` and `betrieb` carries `familie.kurz`; a line for all eight ids; only „rund 30 €“ as money; none of `/statt einstellen|ersetz|keine monatlichen/i`; film and poster exist and the film is under 5 MB; copy guards.
- [ ] Run it, see it fail, write `home.ts`, encode the film (`-t 60.3`, 1280 px, crf 28, audio fade from 59.1 s, faststart) and the poster (56 s), run green, commit.

### Task 2: Film player

**Files:** Create `src/components/home/FilmPlayer.tsx`, `FilmPlayer.test.tsx`.

**Produces:** `FilmPlayer({ film }: { film: (typeof HOME)["hero"]["film"] })`, client.

- [ ] Tests (mocked `play`, `pause`, `IntersectionObserver`, `matchMedia`): muted + loop + controls + `preload="none"` + poster; enters view → plays; reduced motion → does not; paused by the visitor, leaves and re-enters → no play; leaves while playing and re-enters → plays; button click → `currentTime` 0, `muted` false, play, button gone, focus on the video; a rejected `play()` is swallowed; „KI-generiertes Video“ stands as text.
- [ ] Implement: the observer remembers on leaving whether the film was playing and plays again only then. Run green, commit.

### Task 3: Header, menu, footer

**Files:** Modify `src/components/ki-agenten/KontaktButton.tsx`, `KontaktButtonClient.tsx` (+test), `src/lib/prozessCheckCta.ts` (`CHECK_CTA.directShort = "Erstgespräch"`), `src/components/Header.tsx`, `MobileNav.tsx`, `src/lib/nav.ts` and their tests, `Footer.test.tsx`.

**Produces:** `KontaktButton` gains `size?: "default" | "compact"`; compact shows `directShort`.

- [ ] Tests: header desktop + compact → `/kontakt?src=header`; with `?src=linkedin` → `/kontakt?src=linkedin`; drawer button the same; `navLinks` = Leistungen, Vorlagen, Referenzen, Über mich, FAQ, Ratgeber, Kontakt; footer links Vorlagen.
- [ ] Implement, run green, commit.

### Task 4: Sections and page

**Files:** Create `HomeHero.tsx`, `Alltag.tsx`, `MehrArbeit.tsx`, `Harmonie.tsx`, `Abteilungen.tsx`, `SoStarten.tsx` in `src/components/home/`; rewrite `home/Referenzen.tsx`, `src/app/page.tsx`, `src/app/page.test.tsx`. Delete `Hero`, `Problem`, `DerWeg`, `WasIchBaue`, `Werkzeuge`, `Proof`, `GruendeKreis`, `MerakClose` with their tests, and pictures, videos and CSS nothing else uses.

- [ ] Page test: one H1; the H2s in order (Alltag, Mehr Arbeit, Harmonie, Abteilungen, Referenzen, Start, „Fang mit einem an.“); booking links with `home-hero`, `home-weg`, `home-close`; no `/vorlagen` button; the DIHK link; eight cards in order; guarantee title, text and FAQ link from `GARANTIE`; „Betrieb meines Vaters“ twice.
- [ ] Implement, delete the old files, run the whole suite, `tsc`, lint. Commit.

### Task 5: Look, docs, review

- [ ] Browser at 320, 390, 768 and 1440 px: full-page screenshots, no sideways scroll, header fits, film plays with and without sound, reduced motion. Fix what looks off.
- [ ] Update `CLAUDE.md`, `docs/pages.md`. `npm run build`.
- [ ] One fresh reviewer over the branch, fix what holds up, show Ajdin on localhost.
