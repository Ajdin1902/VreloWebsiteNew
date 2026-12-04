// src/components/prozess-check/Result.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { FELD, KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { KARTE as VISITENKARTE } from "@/lib/karte";
import { RESULT_UI, hoursLabel, type ResultCopy, type ProzessCheckAnswers } from "@/lib/prozessCheck";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { VorabFahrplanForm } from "./VorabFahrplanForm";

const FARBEN = ["gletscher", "sonnenlicht", "honig"] as const;
const textLink =
  "rounded-sm font-bold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol";

export function Result({
  answers,
  copy,
  source,
  research,
}: {
  answers: ProzessCheckAnswers;
  copy: ResultCopy;
  /** Attribution slug (`?src=`); travels into the lead mail. */
  source?: string;
  /** Research configured on the server (researchConfigured); passed down to the form. */
  research: boolean;
}) {
  // The wizard screen that held focus unmounts: show the result from its top, focus on its heading.
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.parentElement?.scrollIntoView?.({ block: "start" });
  }, []);

  const { reden } = RESULT_UI;
  return (
    <div className="mt-7 grid gap-3 sm:gap-4 md:mt-10">
      <section className={`${KARTE} scroll-mt-24 bg-vrelo-petrol p-6 text-papier md:p-10`}>
        <h2 ref={headingRef} tabIndex={-1} className={`${KICKER} text-honig outline-none`}>
          {RESULT_UI.resultLabel}
        </h2>
        {/* His own number at full size, the same number as work days, then the arithmetic behind it. */}
        <p className={`mt-4 text-balance ${copy.fits ? "text-5xl md:text-7xl" : "text-3xl md:text-5xl"} ${TITEL}`}>{copy.headline}</p>
        <p className="mt-4 text-pretty text-xl md:text-2xl">{copy.sub}</p>
        {copy.yearLine ? <p className="mt-6 text-pretty text-xl font-bold text-honig md:text-2xl">{copy.yearLine}</p> : null}
        <p className="mt-2 text-pretty text-lg">{copy.verdict}</p>
        {copy.basis ? <p className="mt-6 text-pretty text-sm text-gletscher">{copy.basis}</p> : null}
      </section>

      {copy.topAreas.length > 0 ? (
        <section>
          <h3 className={`mt-6 text-balance text-2xl md:mt-8 md:text-4xl ${TITEL}`}>{RESULT_UI.profileLabel}</h3>
          <ul className="mt-5 grid gap-3 sm:gap-4 lg:auto-cols-fr lg:grid-flow-col">
            {copy.topAreas.map((a, i) => (
              <li key={a.id} className={`${KARTE} p-6 md:p-8 ${FELD[FARBEN[i]].bg}`}>
                <p className={`text-4xl md:text-5xl ${TITEL}`}>{hoursLabel(a.hours)}</p>
                <p className="mt-4 text-balance text-lg font-bold leading-snug">{a.label}</p>
                <p className="mt-2 text-pretty">{a.sentence}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-pretty text-lg">
            {RESULT_UI.nervtPrefix}
            <span className="font-bold">{copy.nervtLabel}</span>.
          </p>
        </section>
      ) : null}

      {copy.fits ? (
        <>
          <section className={`${KARTE} mt-6 scroll-mt-24 bg-tiefes-wasser p-6 text-papier md:mt-8 md:p-10`}>
            <VorabFahrplanForm answers={answers} source={source} research={research} />
          </section>
          <section className={`${KARTE} flex flex-col gap-5 bg-gletscher p-6 sm:flex-row sm:items-center sm:justify-between md:p-8`}>
            <div className="flex items-center gap-4">
              <Image src="/images/karte-portrait.webp" alt="Porträt von Ajdin Dzafic" width={80} height={80} className="h-20 w-20 shrink-0 rounded-full object-cover" />
              <div>
                <h3 className={`text-2xl ${TITEL}`}>{reden.titel}</h3>
                <p className="mt-2 text-pretty">{reden.text}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <KontaktButton src={CHECK_SRC.prozessCheck} />
              <a href={`tel:${VISITENKARTE.phone.replace(/\s+/g, "")}`} className={`${textLink} flex min-h-11 items-center whitespace-nowrap`}>
                {VISITENKARTE.phone}
              </a>
            </div>
          </section>
        </>
      ) : (
        <section className={`${KARTE} bg-gletscher p-6 text-lg md:p-10`}>
          <p className="text-pretty">{RESULT_UI.exitLead}</p>
          <p className="mt-4 text-pretty">
            {RESULT_UI.exitNewsletterPrefix}
            <Link href="/newsletter" className={textLink}>
              {RESULT_UI.exitNewsletterLabel}
            </Link>
            {RESULT_UI.exitNewsletterSuffix}
            <Link href="/ratgeber" className={textLink}>
              {RESULT_UI.exitRatgeberLabel}
            </Link>
            {RESULT_UI.exitSuffix}
          </p>
        </section>
      )}
    </div>
  );
}
