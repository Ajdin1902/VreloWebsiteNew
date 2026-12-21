# „Gut zu wissen“ + „So arbeite ich“ Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One nav menu „Gut zu wissen“ (So arbeite ich · Vorlagen · Ratgeber) and a short new page `/so-arbeite-ich` that shows guarantee, payment, bonus, one contact person and ownership; every guarantee card links there.

**Architecture:** Nav becomes data with menus (`navEntries`), the existing `LeistungenMenu` is generalized into `NavMenu`; `navLinks` stays as the flat list for footer and tests. The page reads its copy from `src/lib/soArbeiteIch.ts` and the guarantee parts from `GARANTIE`, built from the homepage card primitives (`felder.ts`, `Abschluss`).

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind v4, Vitest + RTL.

**Spec:** `docs/superpowers/specs/2026-12-21-gut-zu-wissen-so-arbeite-ich-design.md`

## Global Constraints

- German copy: „…“ quotes (U+201E/U+201C), no U+2013/U+2014, no „, und“, du-form, generic masculine. After every Write/Edit of German copy, verify the bytes (Website CLAUDE.md *Typography bytes*).
- Page copy short: each section one headline + at most one subtitle; card text at most one sentence.
- No Vrelo price on the page or in the payment FAQ: no `€`/„Euro“ except „rund 30 €“ (not used here), no „%“, no „Prozent“, no „20“.
- Never „garantiert“, „spart“, „DSGVO-konform“, „keine monatlichen Kosten“, „sicher weiter“, „BMW“.
- AI data wording: „innerhalb der EU“ + „sensible Daten“.
- Share meta: `title` + `description` only, `alternates.canonical` via `canonical()`.
- `#garantie`: `scroll-mt-*` on the element with the `id`, never inside `Reveal`.
- Run Vitest and servers from `C:/Users/ajdin/Vrelo/Website` (capital `C:`). Commit messages via file + `git commit -F` (PowerShell 5.1), ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Push to `main` only with Ajdin's OK after the localhost review (push = production deploy).

## Review Focus

1. A phone visitor (320 px) opens the burger: „Gut zu wissen“ must show as a group label with its three links, not as a dead link. → Task 2, MobileNav test.
2. A visitor on `/ratgeber/<slug>` or `/vorlagen/<slug>`: „Gut zu wissen“ is highlighted. → Task 2, NavMenu test.
3. A visitor follows „So funktioniert die Garantie“ from Referenzen: lands on `#garantie` and sees the conditions there without another click. → Task 5 page test asserts the `bedingungen` lines inside `#garantie`.
4. The Betreuung page's header must not link its own terms to the build guarantee. → Task 6, Kopf test with a custom `zusatz`.
5. The FAQ payment answer and the page must not contradict each other. → Task 3 + Task 4 tests assert both name „Festpreis“ and „nach Ergebnis“.

---

### Task 1: Nav data with menus

**Files:**
- Modify: `src/lib/nav.ts`
- Test: `src/lib/nav.test.ts`, `src/components/Footer.test.tsx`

**Interfaces:**
- Produces:
  - `type MenuItem = { href: string; label: string; kurz: string }`
  - `type NavMenuEntry = { label: string; id: string; href?: string; items: MenuItem[] }`
  - `type NavEntry = NavLink | NavMenuEntry`; `isMenu(e: NavEntry): e is NavMenuEntry` (checks `"items" in e`)
  - `navEntries: NavEntry[]` = Leistungen menu (`id: "leistungen"`, `href: "/leistungen"`, `items: leistungen`), `/referenzen`, `/ueber-mich`, `/faq`, Gut zu wissen menu (`id: "gut-zu-wissen"`, no `href`, `items: gutZuWissenMenu`), `/kontakt`
  - `gutZuWissenMenu: MenuItem[]` = `{"/so-arbeite-ich","So arbeite ich","Ablauf, Garantie und Zahlung"}`, `{"/vorlagen","Vorlagen","Kostenlose Baupläne"}`, `{"/ratgeber","Ratgeber","Artikel zu KI im Betrieb"}`
  - `navLinks: NavLink[]` derived from `navEntries`: a link stays, a menu with `href` gives `{href,label}`, a menu without `href` gives its items as `{href,label}`
  - `leistungenMenu` stays exported (MobileNav, LeistungenMenu tests until Task 2).

- [ ] **Step 1: Write the failing tests.** In `nav.test.ts` replace the „top nav“ test:
```ts
it("shows six entries, Vorlagen and Ratgeber inside Gut zu wissen (Ajdin 2026-12-21)", () => {
  expect(navEntries.map((e) => e.label)).toEqual(["Leistungen", "Referenzen", "Über mich", "FAQ", "Gut zu wissen", "Kontakt"]);
  const g = navEntries.find((e) => e.label === "Gut zu wissen")!;
  expect(isMenu(g) && g.href).toBeFalsy();
  expect(isMenu(g) ? g.items.map((i) => i.href) : []).toEqual(["/so-arbeite-ich", "/vorlagen", "/ratgeber"]);
});
it("keeps a flat page list for the footer", () => {
  expect(navLinks.map((l) => l.href)).toEqual(["/leistungen", "/referenzen", "/ueber-mich", "/faq", "/so-arbeite-ich", "/vorlagen", "/ratgeber", "/kontakt"]);
});
```
In `Footer.test.tsx` add: link „So arbeite ich“ has `href` `/so-arbeite-ich`.
- [ ] **Step 2:** Run `npx vitest run src/lib/nav.test.ts src/components/Footer.test.tsx` → FAIL (`navEntries` not exported).
- [ ] **Step 3:** Implement the interfaces above in `nav.ts`.
- [ ] **Step 4:** Same command → PASS. The Header still maps `navLinks` and now shows eight flat links: expected until Task 2.
- [ ] **Step 5:** Commit `feat(nav): nav entries with menus, Gut zu wissen data`.

### Task 2: One reusable menu in header and phone drawer

**Files:**
- Rename: `src/components/LeistungenMenu.tsx` → `src/components/NavMenu.tsx`, `LeistungenMenu.test.tsx` → `NavMenu.test.tsx`
- Modify: `src/components/Header.tsx`, `src/components/MobileNav.tsx`, `src/lib/nav.ts` (remove `leistungenMenu` if unused)
- Test: `NavMenu.test.tsx`, `Header.test.tsx`, `MobileNav.test.tsx`

**Interfaces:**
- Consumes: `navEntries`, `isMenu`, `NavMenuEntry` (Task 1).
- Produces: `NavMenu({ menu, pathname }: { menu: NavMenuEntry; pathname: string | null })`.
  - With `menu.href`: label is a link + separate toggle `aria-label={`${menu.label}-Menü`}` (today's Leistungen behaviour).
  - Without `href`: the toggle is the label itself: `<button aria-expanded aria-controls={`${menu.id}-menu`}>{menu.label}<chevron/></button>`.
  - Panel `ul#${menu.id}-menu`; open/close behaviour unchanged (route change, Escape → focus to toggle, outside click, focus leaving).
  - Section active (`font-semibold text-vrelo-petrol` on label or toggle) when `pathname` starts with `menu.href` or any item `href`.

- [ ] **Step 1: Write the failing tests.** Move the Leistungen cases to `NavMenu.test.tsx` rendering `<NavMenu menu={leistungenEntry} …/>` (taken from `navEntries`), unchanged assertions. Add:
```ts
const gzw = () => screen.getByRole("button", { name: "Gut zu wissen" });
it("opens Gut zu wissen from its label, no hub link", () => {
  render(<NavMenu menu={gutZuWissenEntry} pathname="/" />);
  expect(screen.queryByRole("link", { name: "Gut zu wissen" })).toBeNull();
  fireEvent.click(gzw());
  expect(document.querySelectorAll("#gut-zu-wissen-menu a")).toHaveLength(3);
  expect(screen.getByRole("link", { name: /^So arbeite ich/ })).toHaveAttribute("href", "/so-arbeite-ich");
});
it("highlights Gut zu wissen on an article and on a Bauplan", () => {
  for (const p of ["/ratgeber/was-ist-ein-ki-agent", "/vorlagen/shk-bauplan", "/so-arbeite-ich"]) {
    const { unmount } = render(<NavMenu menu={gutZuWissenEntry} pathname={p} />);
    expect(gzw()).toHaveClass("text-vrelo-petrol");
    unmount();
  }
});
```
`Header.test.tsx`: the Vorlagen assertion opens the menu first (`fireEvent.click(getByRole("button", { name: "Gut zu wissen" }))`), then expects the link `/vorlagen`. `MobileNav.test.tsx` add: open drawer → text „Gut zu wissen“ is not a link (`queryByRole("link", { name: "Gut zu wissen" })` null) and links „So arbeite ich“, „Vorlagen“, „Ratgeber“ exist with their hrefs.
- [ ] **Step 2:** `npx vitest run src/components` → FAIL.
- [ ] **Step 3:** Implement `NavMenu`; Header maps `navEntries` (`isMenu(e) ? <NavMenu menu={e} pathname={pathname} /> : <Link …>`); MobileNav maps `navEntries`: a menu with `href` renders the link + indented items (today), a menu without `href` renders `<p>` with the label in the same text style + indented items. Update the Header comment „seven links“ to six.
- [ ] **Step 4:** `npx vitest run src/components src/lib/nav.test.ts` → PASS.
- [ ] **Step 5:** Commit `feat(nav): generic NavMenu, Gut zu wissen in header and drawer`.

### Task 3: Guarantee parts and the payment FAQ

**Files:**
- Modify: `src/lib/garantie.ts`, `src/lib/faq.ts:53-60`
- Test: `src/lib/garantie.test.ts`, `src/lib/faq.test.ts:73-78`

**Interfaces:**
- Produces on `GARANTIE` (existing keys unchanged):
  - `seite: "/so-arbeite-ich#garantie"`
  - `teile: [{ titel: "Den vollen Preis erst nach der Abnahme.", text: "Die zweite Hälfte zahlst du, wenn alles läuft und du abgenommen hast." }, { titel: "14 Tage Feinschliff.", text: "Sonderfälle aus dem echten Betrieb ergänze ich in dieser Zeit kostenlos." }]`
  - `bedingungen: ["Die zwei Wochen beginnen, sobald ich alle Zugänge habe. Warte ich auf etwas von dir, ruht die Frist", "Gilt für jeden Bau nach dem kostenlosen Prozess-Audit, also nach Erstgespräch und Fahrplan"]`
  - `faqAntwort` = today's first two lines, `...bedingungen`, today's „Am Ende prüfen wir …“ line, then „Den vollen Preis zahlst du erst nach der Abnahme“ and „Danach folgen 14 Tage Feinschliff: Sonderfälle aus dem echten Betrieb ergänze ich kostenlos“.
  - FAQ „Wie wird bezahlt?“ answer: `["Du wählst: Festpreis oder nach Ergebnis", "Festpreis: die Hälfte bei Auftrag, die Hälfte nach der Abnahme", "Nach Ergebnis: was du zahlst, richtet sich danach, was das System nachweislich für dich erledigt", "Kannst du zwei Wochen nach dem Onboarding noch nicht testen, bekommst du die Anzahlung zurück"]`; the comment above it → `// Ajdin 2026-12-21: two models, Festpreis or nach Ergebnis, no number.`

- [ ] **Step 1: Write the failing tests.** `garantie.test.ts`: extend the conditions test with `"vollen Preis", "Feinschliff"`; assert `GARANTIE.seite === "/so-arbeite-ich#garantie"` and `GARANTIE.faqAntwort` contains every `GARANTIE.bedingungen` line; change the copy-guard test to collect strings deeply:
```ts
const strings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
for (const s of strings(GARANTIE)) expect(findCopyIssues(s), s).toEqual([]);
```
`faq.test.ts`: the payment test becomes „names both models, the refund, no number“: contains `"Festpreis", "nach Ergebnis", "Hälfte", "nach der Abnahme", "zwei Wochen", "zurück"`; `not.toMatch(/\d[\d.]* ?(Euro|€)|%|Prozent/)`.
- [ ] **Step 2:** `npx vitest run src/lib/garantie.test.ts src/lib/faq.test.ts` → FAIL.
- [ ] **Step 3:** Implement; verify quote bytes in both files.
- [ ] **Step 4:** Same command → PASS.
- [ ] **Step 5:** Commit `feat(garantie): full price after Abnahme, Feinschliff, two payment models in the FAQ`.

### Task 4: Page copy module

**Files:**
- Create: `src/lib/soArbeiteIch.ts`, `src/lib/soArbeiteIch.test.ts`

**Interfaces:**
- Consumes: `GARANTIE` (Task 3).
- Produces `SO_ARBEITE_ICH` (`as const`), exact copy (drafts until the Task 7 review):
  - `kopf: { titel: "So arbeite ich", sub: "Vom ersten Gespräch bis zur Betreuung: was passiert, was du bekommst und wann du zahlst." }`
  - `weg: { titel: "Der Weg", sub: "Du weißt immer, wo wir stehen.", schritte: [Erstgespräch „30 Minuten, kostenlos.“ · Messung „Wir zählen nach, was die Aufgabe dich heute kostet.“ · Fahrplan „Kostenlos. Er gehört dir, auch ohne mich.“ · Angebot „Alles, was das System können muss, steht drin.“ · Bau „Auf deinem eigenen Server.“ · Test „Nach zwei Wochen testest du mit echten Fällen.“ · Abnahme „Wir prüfen jede Anforderung gemeinsam.“ · Feinschliff „14 Tage, in denen ich mitteste und nachschärfe.“] }` as `{ titel, text }[]`; `bildBeiSchritt: "Fahrplan"`, `bild: { src: "/images/vorab-fahrplan-beispiel.webp", alt: "Beispiel eines Vorab-Fahrplans für einen Elektrobetrieb" }`
  - `garantie: { titel: "Dein Risiko trage ich.", karten: [{ titel: GARANTIE.titel, text: GARANTIE.text }, ...GARANTIE.teile], faqLink: "Alle Fragen zur Garantie" }`
  - `zahlung: { titel: "Du entscheidest, wie du zahlst.", modelle: [{ titel: "Festpreis", text: "Die Hälfte bei Auftrag, die Hälfte nach der Abnahme." }, { titel: "Nach Ergebnis", text: "Was du zahlst, richtet sich danach, was das System nachweislich für dich erledigt." }] }`
  - `bonus: { titel: "Immer dabei, wo es passt.", sub: "Für deine Kunden. Ohne Aufpreis.", punkte: [{ "Bewertungen anfragen", "Zufriedene Kunden werden um eine Google-Bewertung gebeten, wenn sie vorher zugestimmt haben." }, { "Willkommensmail", "Neue Kunden bekommen eine persönliche Begrüßung." }, { "Status-Updates", "Deine Kunden wissen, wo ihr Auftrag steht, ohne anzurufen." }], bild: { src: "/images/assistenten/fuer-kunden.webp", alt: "Ein freundlicher Roboter winkt in einem hellen Büro" } }`
  - `person: { titel: "Du sprichst nur mit mir.", sub: "Beratung, Bau und Betreuung.", punkte: ["Über drei Jahre Automatisierung in der Logistik eines internationalen Automobilkonzerns.", "Die Seite des Inhabers kenne ich aus dem Betrieb meines Vaters."] }` (portrait from `portraits.sitzend`)
  - `eigentum: { titel: "Alles gehört dir.", punkte: ["Dein Server, deine Konten. Hörst du mit mir auf, läuft es weiter.", "Sensible Daten verarbeitet die KI innerhalb der EU, in deinem eigenen Konto."], bild: { src: "/images/was-ich-baue.webp", alt: "" } }`
  - `betreuung: { titel: "Betreuung, wenn du willst.", sub: "Vier Stufen. Ohne Betreuung läuft dein System weiter, nur ohne Updates.", link: { href: "/leistungen/betreuung", text: "Zur Betreuung" } }`

- [ ] **Step 1: Write the failing test** `soArbeiteIch.test.ts` (collect every string with the deep `strings()` helper from Task 3):
  - every string passes `findCopyIssues`;
  - no match for `/€|\bEuro\b|%|Prozent|\b20\b|garantiert|spart|DSGVO|keine monatlichen|sicher weiter|BMW/i`;
  - `weg.schritte` has 8 entries, titles in the order above;
  - `garantie.karten[0].titel === GARANTIE.titel` and `karten.length === 3`;
  - `zahlung.modelle` titles `["Festpreis", "Nach Ergebnis"]`;
  - the review bonus text contains „vorher zugestimmt“; the data line contains „innerhalb der EU“ and „Sensible Daten“;
  - every `sub` and card `text` has at most 18 words (short-page rule; the shared `GARANTIE.text` has 17).
- [ ] **Step 2:** `npx vitest run src/lib/soArbeiteIch.test.ts` → FAIL (module missing).
- [ ] **Step 3:** Create the module; verify quote bytes.
- [ ] **Step 4:** Same command → PASS.
- [ ] **Step 5:** Commit `feat(so-arbeite-ich): page copy module`.

### Task 5: The page `/so-arbeite-ich`

**Files:**
- Create: `src/app/so-arbeite-ich/page.tsx`, `src/app/so-arbeite-ich/page.test.tsx`
- Modify: `src/lib/prozessCheckCta.ts` (`CHECK_SRC.soArbeiteIch = "so-arbeite-ich"`), `src/app/sitemap.ts`, `src/app/sitemap.test.ts`

**Interfaces:**
- Consumes: `SO_ARBEITE_ICH` (Task 4), `GARANTIE.bedingungen`, `faqHref(GARANTIE.faqFrage)`, `KARTE`, `TITEL`, `KICKER`, `FELD` (`felder.ts`), `Abschluss` with `KI_AGENTEN.abschluss` and `src={CHECK_SRC.soArbeiteIch}`, `portraits.sitzend`, `WeiterLink`, `next/image`.
- Produces: route `/so-arbeite-ich`; `metadata = { alternates: { canonical: canonical("/so-arbeite-ich") }, title: "So arbeite ich", description: "Wie ich arbeite: der Weg vom Erstgespräch bis zur Abnahme, die Garantie, wie du zahlst und was immer dabei ist." }`.

- [ ] **Step 1: Write the failing test** `page.test.tsx` (pattern of `src/app/ueber-mich/page.test.tsx`):
  - one `h1` „So arbeite ich“; `h2`s in order: Der Weg, Dein Risiko trage ich., Du entscheidest, wie du zahlst., Immer dabei, wo es passt., Du sprichst nur mit mir., Alles gehört dir., Betreuung, wenn du willst., then the Abschluss heading;
  - `document.getElementById("garantie")` exists, has a class starting `scroll-mt-`, and contains every `GARANTIE.bedingungen` line and the link „Alle Fragen zur Garantie“ → `faqHref(GARANTIE.faqFrage)`;
  - link „Zur Betreuung“ → `/leistungen/betreuung`;
  - exactly one link named „Erstgespräch buchen“, `href` `/kontakt?src=so-arbeite-ich`;
  - images: alt of the Fahrplan picture and `portraits.sitzend.alt` are present.
  - `sitemap.test.ts`: contains `${siteUrl}/so-arbeite-ich`.
- [ ] **Step 2:** `npx vitest run src/app/so-arbeite-ich src/app/sitemap.test.ts` → FAIL.
- [ ] **Step 3:** Build the page from the spec's section table: homepage look (cards on `bg-papier`, `max-w-6xl`), steps as a numbered grid (`md:grid-cols-4`, compact list on phones), the Fahrplan image inside the Fahrplan step card or a wide card beside the steps, `#garantie` as a `section` with three cards (first `bg-honig`) and the `bedingungen` as `text-sm` lines below, two payment cards, bonus cards with the robot image card, the person card with the portrait, the ownership card with the water image, the Betreuung card with `WeiterLink`, then `Abschluss`. No `Reveal` around `#garantie`. Add the route to `sitemap.ts` after `"/ueber-mich"`.
- [ ] **Step 4:** Same command → PASS.
- [ ] **Step 5:** Commit `feat(so-arbeite-ich): the page, sitemap, CTA source`.

### Task 6: Guarantee links point to the page

**Files:**
- Modify: `src/components/referenzen/GarantieKarte.tsx`, `src/components/bauplan/BauplanGarantie.tsx`, `src/app/ueber-mich/page.tsx:155`, `src/components/home/SoStarten.tsx`, `src/components/leistungen/Kopf.tsx`
- Test: `src/app/referenzen/page.test.tsx:65`, `src/app/leistungen/prozessautomatisierung/page.test.tsx:41`, `src/app/ueber-mich/page.test.tsx:53`, plus new cases for SoStarten (homepage test or a `SoStarten.test.tsx`) and Kopf (`Kopf.test.tsx`)

**Interfaces:**
- Consumes: `GARANTIE.seite`, `GARANTIE.faqLink` (unchanged text „So funktioniert die Garantie“).
- `Kopf`: when `zusatz === GARANTIE.titel` the zusatz renders as `<Link href={GARANTIE.seite}>`; a custom `zusatz` (Betreuung) stays plain text.
- `SoStarten`: a `WeiterLink` `GARANTIE.faqLink` → `GARANTIE.seite` inside the honig guarantee card.
- Unchanged on purpose: `HomeHero`, `ElektroBauplanPage`, parked `makler`.

- [ ] **Step 1: Write the failing tests.** The three existing link assertions expect `href` `"/so-arbeite-ich#garantie"`. New: SoStarten renders the link „So funktioniert die Garantie“ → `/so-arbeite-ich#garantie`; Kopf with default `zusatz` renders a link named `GARANTIE.titel` → `/so-arbeite-ich#garantie`; Kopf with `zusatz="Ab dem 3. Monat monatlich kündbar."` renders no link with that name.
- [ ] **Step 2:** `npx vitest run src/app src/components` → FAIL on exactly those cases.
- [ ] **Step 3:** Implement the five changes; drop the now unused `faqHref` imports.
- [ ] **Step 4:** Same command → PASS.
- [ ] **Step 5:** Commit `feat(garantie): guarantee cards link to So arbeite ich`.

### Task 7: Docs, copy review, verification on localhost

**Files:**
- Modify: `CLAUDE.md` (Website: the „Top nav“ sentence in *Primary CTA*, the *Routes* list, the *Guarantee* line: links go to `/so-arbeite-ich#garantie`), `docs/pages.md` (new `## /so-arbeite-ich` section: purpose, sections, image list, the guarantee-link rule, the short-copy rule)

- [ ] **Step 1:** Run the `stop-slop` skill over every German string in `soArbeiteIch.ts`, the new `GARANTIE` lines and the FAQ payment answer; Brand.md wins on conflict. Apply changes, rerun `npx vitest run`, verify bytes.
- [ ] **Step 2:** Update the two docs; check bytes.
- [ ] **Step 3:** Full check: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build` (all servers stopped first) → all green.
- [ ] **Step 4:** `npm start` from `C:/Users/ajdin/Vrelo/Website`; Playwright screenshots of `/so-arbeite-ich` at 1440 px and 320 px (scroll through first for `Reveal`), the header with the open „Gut zu wissen“ menu, the open phone drawer, and `/referenzen` → click „So funktioniert die Garantie“ lands on `#garantie` below the sticky header. Every headline fits at 320 px.
- [ ] **Step 5:** Commit `docs: Gut zu wissen menu and So arbeite ich page`. Stop the server by its process id. Show Ajdin the screenshots and the localhost URL; push to `main` only with his OK.
