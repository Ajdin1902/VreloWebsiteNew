// src/app/prozess-check/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import { ProzessCheck } from "@/components/prozess-check/ProzessCheck";
import { ProzessCheckFromUrl } from "@/components/prozess-check/ProzessCheckFromUrl";
import { PAGE_UI } from "@/lib/prozessCheck";
import { researchConfigured } from "@/lib/vorabFahrplan/job";

// The form's server action runs in this page's function: PDF render plus two mails need headroom.
export const maxDuration = 60;

export const metadata: Metadata = {
  title: "Prozess-Check",
  // COPY: Ajdin approves
  description:
    "In fünf Minuten siehst du, wie viele Stunden pro Woche dich wiederkehrende Aufgaben kosten. Danach bekommst du deinen Vorab-Fahrplan als PDF per Mail. Kein Login.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/prozess-check" },
};

// The homepage's look (Ajdin 2026-12-04): no picture and no start screen, the first question is on the first screen.
export default function ProzessCheckPage() {
  return (
    <div className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-24 md:pt-16">
        <p className={`${KICKER} text-vrelo-petrol`}>{PAGE_UI.eyebrow}</p>
        <h1 className={`mb-4 mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{PAGE_UI.titel}</h1>
        {/* ?src=brief-<segment> (letter batches via /brief) is read on the
            client; the fallback renders the same questionnaire without it. */}
        {/* research: read from env at render (build time on a static page), same check as the action. */}
        <Suspense fallback={<ProzessCheck research={researchConfigured()} />}>
          <ProzessCheckFromUrl research={researchConfigured()} />
        </Suspense>
      </div>
    </div>
  );
}
