---
name: sending-newsletter
description: Use when writing, previewing, testing, or sending a Vrelo email newsletter issue – a new content/newsletter/*.md issue, the `npm run newsletter` preview/test/send workflow, or broadcasting „Die Quelle“ via Resend.
---

# Sending a Newsletter Issue

## Overview
Author one weekly Vrelo newsletter issue as a Markdown file, then ship it: preview, test-send to yourself, flip it off draft, broadcast to the Resend segment. The editorial rules (goal, voice, the four sections, cadence) live in the playbook; this skill is the operational runbook for the send pipeline under `scripts/newsletter/`.

Client copy is German; the brand voice is calm over hype. Nothing broadcasts by accident: every issue is `draft: true` until you deliberately flip it.

## Read first
- **Editorial playbook (voice + the four sections + examples):** `Knowledge/marketing/newsletter.md`. Required before writing copy.
- **Build notes + gotchas:** the *Gotchas* below (this skill is the home of the send-pipeline detail; `Website/CLAUDE.md` only points here).
- **An existing issue to mirror:** `content/newsletter/2026-06-30-der-kunde-um-22-uhr.md`. ⚠️ That issue and the 08-08 one stay `draft: true` by decision: never send them.

## One-time prerequisites (before the first real send)
- **Resend:** create the Audience + a Segment; note the segment id.
- **Local CLI env** in `Website/.env.local` (Vercel env doesn't reach the local script): `RESEND_API_KEY`, `NEWSLETTER_FROM` (falls back to `CONTACT_FROM`), `NEWSLETTER_SEGMENT_ID`, `NEXT_PUBLIC_SITE_URL`. Keep `NEXT_PUBLIC_SITE_URL` at `https://vrelo-ki.de`: it builds every image and link URL in the email, and a `vercel.app` host next to a `vrelo-ki.de` sender reads as spam. `NEWSLETTER_SECRET` is **not** needed locally (the site's signup/confirm uses it in Vercel).
- **Vercel env** is write-only (`vercel env pull` returns these values empty), and **Preview still holds an old segment value**: `vercel env add … preview` loops on its branch prompt, so set Preview in the dashboard.
- **Node >= 22.9** (the `npm run newsletter` script uses `--env-file-if-exists`).
- **Site must be deployed** at the public URL: the email's logo and meme are absolute URLs (`<siteUrl>/logo/...`, `<siteUrl>/images/newsletter/...`). If the site is not live, those images are broken in real inboxes.

## Author the issue
1. Create `content/newsletter/<YYYY-MM-DD>-<slug>.md` with frontmatter:
   ```yaml
   ---
   subject: "calm + concrete; name something the body actually delivers"
   previewText: "one line shown as the inbox preview"
   date: "YYYY-MM-DD"
   draft: true
   ---
   ```
2. Body = the four fixed sections from the playbook, each a `## ` heading then its text:
   `## Kurz aus der KI-Welt`, `## Der Tipp der Woche`, `## So nutze ich es`, `## Meme der Woche`. Open with „Hi,“ and a 1-2 sentence intro; close with a „Bis zum nächsten Mal“ sign-off (next line just `Ajdin`, no dash), then a **`P.S.`** line: the fixed close that carries the one ask (forward-info nugget + soft reply-driven push; see the playbook §5). No body CTA before the sign-off: the P.S. is the only ask.
   - `## Der Tipp der Woche` auto-renders as the warm sonnenlicht callout card; no extra markup. ⚠️ It keys on that **exact** heading (an issue headed `## Tipp der Woche` lost the card).
   - The meme is an image line: `![<alt>](/images/newsletter/<file>.png)`. Put the PNG (1200×670, no KI label) in `public/images/newsletter/`; the mail shows it at max 320 px, so the caption must stay readable at that size.
   - No list syntax: lines of one block are joined with `<br>`, so write a list as plain numbered lines (`- ` would print literally).
   - The P.S. links a same-day Ratgeber article: publish the article first and `curl` its live URL (and the meme's) before `--send`.
3. **German typography (verify the bytes).** Rules per Brand.md (it wins on conflict) and the playbook §5: German quotes are „…“ (U+201E open / U+201C close), single quotes ‚…‘ (U+201A / U+2018). **No Gedankenstrich at all**, neither the en-dash (U+2013) nor the em-dash (U+2014): join clauses with comma, period or colon; ranges with „bis“. **No comma before „und“**: rebuild the sentence where grammar would need one. The Write/Edit tools silently downgrade the closing quote, so author the `.md` via a small `node`/`fs` script (or verify right after) instead of trusting Edit. Check:
   ```bash
   node -e 'const s=require("fs").readFileSync("content/newsletter/<slug>.md","utf8");const c=r=>(s.match(r)||[]).length;console.log({open:c(/\u201E/g),close:c(/\u201C/g),dash:c(/[\u2013\u2014]/g),commaUnd:c(/, und /g)})'
   ```
   `open` must equal `close`; `dash` and `commaUnd` must be `0`. (Write the patterns as unicode escapes: a literal “ in a shell one-liner can get downgraded and the check reports clean on a dirty file.)

## Ship it
Run from `Website/`:
1. **Preview** (no secrets needed): `npm run newsletter -- --preview <slug>` -> open `.preview/newsletter-<slug>.html` in a browser. Check layout, the callout, the typography. (Images load only if `NEXT_PUBLIC_SITE_URL` points somewhere that serves them.)
2. **Test-send to yourself:** `npm run newsletter -- --test you@example.de <slug>` -> open it in a real inbox (ideally Gmail + Apple Mail + Outlook). Confirm the logo and meme render and the layout holds.
3. **Flip the gate:** change frontmatter `draft: true` -> `draft: false`.
4. **Broadcast:** `npm run newsletter -- --send <slug>` (add `--at 2026-07-01T08:00:00Z` to schedule; ISO 8601 or Resend relative time like „in 2 days“).

## Gotchas
- **`--send` is single-shot per slug.** It refuses a `draft: true` issue, and refuses a slug already sent/scheduled (it checks `broadcasts.list()`), so you cannot double-email. To re-send on purpose, rename the issue or delete the old broadcast in Resend.
- **Broadcasts target the Resend segment `NEWSLETTER_SEGMENT_ID`**, not the account's contacts. ⚠️ A wrong or empty segment fails `--send` with 422 „audience … has no contacts“; check membership via `GET /contacts/{id}/segments`.
- **Sender = `NEWSLETTER_FROM`** (falls back to `CONTACT_FROM`), so issues send from `newsletter@vrelo-ki.de`; replies *and* bounces land there, so that inbox must be monitored.
- **Test mails** to `ajdin@vrelo-ki.de` land in `INBOX.System`.
- **Windows:** the CLI may print `Assertion failed … async.c` after „Test sent“/„scheduled“: the mail went out, ignore it.
- **Images are absolute URLs.** The logo (`/logo/vrelo-lockup-navy.png`) and the meme must be live on the deployed site, or they break in inboxes. A test-send is the real check.
- **Unsubscribe** is the literal `{{{RESEND_UNSUBSCRIBE_URL}}}` merge tag: Resend fills it per recipient **only on `--send`**; preview/test swap it for a real `/newsletter` link. **Don't hardcode a URL on the broadcast path**: Resend needs the literal tag for one-click unsubscribe.
- Logic is plain `.mjs` under `scripts/newsletter/` (bare `node` cannot import TS or the `@/` alias). Tests: `npx vitest run scripts/newsletter/`.

## Reference
- Orchestrator: `scripts/send-newsletter.mjs`; modules: `scripts/newsletter/{issue,markdown,email,args}.mjs`.
- Command: `package.json` -> `"newsletter"`.
