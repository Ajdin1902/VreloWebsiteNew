// src/components/newsletter/NewsletterForm.tsx
"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { subscribeToNewsletter, type NewsletterState } from "@/app/newsletter/actions";
import { NewsletterSuccess } from "./NewsletterSuccess";
import { TITEL } from "@/components/ki-agenten/felder";
import { lightLinkClass } from "@/components/kontakt/onDarkLink";
import { NEWSLETTER } from "@/lib/newsletterSeite";

const initial: NewsletterState = { status: "idle" };

// `compact` = the small footer embed (kept on its existing dark-footer styling).
// The full variant is the content of the form card on /newsletter.
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initial);
  const [renderedAt] = useState(() => Date.now());

  if (state.status === "ok") {
    // Footer keeps a quiet inline confirmation; the full page shows the payoff.
    return compact ? (
      <p className="text-sm text-gletscher">
        Fast geschafft. Schau in dein Postfach und bestätige deine Anmeldung.
      </p>
    ) : (
      <NewsletterSuccess />
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "error" ? state.values : undefined;

  // /newsletter shows both variants, so each needs its own ids.
  const id = compact ? "nl-footer" : "nl";
  // Compact (footer) is on-dark; the full variant is on-light on the sonnenlicht card.
  const inputClass = compact
    ? "mt-1 w-full rounded-md border border-faden bg-papier px-3 py-2 text-tinte focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
    : "mt-1 min-h-12 w-full rounded-xl border border-vrelo-petrol/50 bg-papier px-4 py-3 text-tinte focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-sonnenlicht";
  const labelClass = compact ? "text-sm text-gletscher" : "font-semibold";
  const consentClass = compact ? "text-xs text-stein" : "text-pretty";
  const errorClass = compact ? "text-sm text-signal" : "text-sm text-signal-tief";
  const consentLinkClass = compact ? "underline underline-offset-2" : lightLinkClass;
  const buttonClass = compact
    ? "px-5 py-2.5 text-sm bg-amber text-tiefes-wasser hover:bg-honig focus-visible:ring-amber focus-visible:ring-offset-papier"
    : "min-h-12 w-full px-7 text-base bg-tiefes-wasser text-papier hover:bg-vrelo-petrol focus-visible:ring-tiefes-wasser focus-visible:ring-offset-sonnenlicht sm:w-auto";

  const form = (
    <form action={formAction} className={compact ? "space-y-3" : "space-y-5"} noValidate>
      <input type="hidden" name="renderedAt" value={renderedAt} />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div>
        <label htmlFor={`${id}-email`} className={labelClass}>E-Mail</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={inputClass} defaultValue={values?.email}
          aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-err` : undefined} />
        {errors.email && <p id={`${id}-email-err`} className={`mt-1 ${errorClass}`}>{errors.email}</p>}
      </div>

      <label className={`flex items-start ${compact ? "gap-2" : "gap-3"} ${consentClass}`}>
        <input id={`${id}-consent`} type="checkbox" name="consent" className={compact ? "mt-1" : "mt-0.5 h-5 w-5 shrink-0 accent-tiefes-wasser"}
          aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${id}-consent-err` : undefined} />
        <span>
          Ich möchte den Newsletter erhalten und habe die{" "}
          <Link href="/datenschutz" className={consentLinkClass}>Datenschutzerklärung</Link> gelesen.
        </span>
      </label>
      {errors.consent && <p id={`${id}-consent-err`} className={errorClass}>{errors.consent}</p>}

      {state.status === "error" && <p className={errorClass}>{state.message}</p>}

      <button type="submit" disabled={pending}
        className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${buttonClass}`}>
        {pending ? "Wird gesendet …" : "Anmelden"}
      </button>
    </form>
  );

  if (compact) return form;

  return (
    <>
      <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{NEWSLETTER.form.titel}</h2>
      <p className="mt-3 text-pretty text-lg leading-snug">{NEWSLETTER.form.text}</p>
      <div className="mt-6">{form}</div>
    </>
  );
}
