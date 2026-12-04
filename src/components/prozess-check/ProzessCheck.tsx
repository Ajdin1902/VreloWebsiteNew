// src/components/prozess-check/ProzessCheck.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { KARTE } from "@/components/ki-agenten/felder";
import {
  PAGE_UI,
  RESULT_UI,
  WIZARD_UI,
  activeScreens,
  resultCopy,
  type AreaId,
  type ProzessCheckAnswers,
} from "@/lib/prozessCheck";
import { Question } from "./Question";
import { HoursGrid } from "./HoursGrid";
import { MultiChoice } from "./MultiChoice";
import { AufgabeStep } from "./AufgabeStep";
import { ProgrammeStep } from "./ProgrammeStep";
import { GruppeStep } from "./GruppeStep";
import { Result } from "./Result";

type PartialAnswers = Partial<ProzessCheckAnswers>;

export function ProzessCheck({
  source,
  research,
}: {
  /** Research configured on the server; decides the consent text of the form. */
  research: boolean;
  /** Attribution slug from `?src=` (e.g. `brief-handwerk`), already normalized. */
  source?: string;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<PartialAnswers>({});

  const screens = activeScreens(answers);

  // The clicked button unmounts on every step change: move focus to the new step.
  // Skipped on first render so the page does not steal focus on load.
  const stepRef = useRef<HTMLDivElement | null>(null);
  const firstRender = useRef(true);
  const screenId = screens[index]?.id;
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    stepRef.current?.focus({ preventScroll: true });
    // The last screen may have been long: start the next one at its top.
    stepRef.current?.parentElement?.scrollIntoView?.({ block: "start" });
  }, [screenId]);

  if (index >= screens.length) {
    // Required steps gate their own Weiter, so the defaults only cover skipped optional steps.
    const bereiche = answers.bereiche ?? [];
    const final: ProzessCheckAnswers = {
      bereiche,
      stunden: answers.stunden ?? {},
      nervt: answers.nervt ?? bereiche[0] ?? "anfragen",
      kanaele: answers.kanaele ?? [],
      menge: answers.menge ?? "bis5",
      wer: answers.wer ?? "ich",
      programmeChips: answers.programmeChips ?? [],
      programmeText: answers.programmeText ?? "",
      arbeitstag: answers.arbeitstag ?? "",
      abende: answers.abende ?? "nein",
      versucht: answers.versucht ?? "nichts",
      branche: answers.branche ?? "anderes",
      team: answers.team ?? "allein",
      arbeitsort: answers.arbeitsort ?? "buero",
      ...(answers.website ? { website: answers.website } : {}),
    };
    return <Result answers={final} copy={resultCopy(final)} source={source} research={research} />;
  }

  const screen = screens[index];
  const step = screen.steps[0];
  const advance = (patch: PartialAnswers) => {
    setAnswers((prev) => ({ ...prev, ...patch }));
    setIndex((i) => i + 1);
  };
  const back = () => setIndex((i) => Math.max(0, i - 1));
  const showBack = index > 0;

  // Picking areas keeps stunden/nervt consistent: drop what is no longer picked;
  // a single area is also the nervt answer (that step is skipped).
  const pickAreas = (bereiche: AreaId[]) => {
    const stunden = Object.fromEntries(
      Object.entries(answers.stunden ?? {}).filter(([id]) => bereiche.includes(id as AreaId)),
    );
    const nervt =
      bereiche.length === 1 ? bereiche[0] : answers.nervt && bereiche.includes(answers.nervt) ? answers.nervt : undefined;
    advance({ bereiche, stunden, nervt });
  };

  let body;
  if (screen.steps.length > 1) {
    body = (
      <GruppeStep
        key={screen.id}
        screen={screen}
        initial={answers as Record<string, string | undefined>}
        onSubmit={(v) => advance(v as PartialAnswers)}
        onBack={back}
        showBack={showBack}
      />
    );
  } else switch (step.kind) {
    case "multi":
      body = <MultiChoice step={step} initial={answers.bereiche ?? []} onSubmit={pickAreas} onBack={back} showBack={showBack} />;
      break;
    case "grid":
      body = (
        <HoursGrid
          label={step.label}
          hint={step.hint}
          max={step.max}
          areas={answers.bereiche ?? []}
          initial={answers.stunden}
          onSubmit={(stunden) => advance({ stunden })}
          onBack={back}
          showBack={showBack}
        />
      );
      break;
    case "aufgabe":
      body = (
        <AufgabeStep
          step={step}
          initial={{ kanaele: answers.kanaele ?? [], menge: answers.menge, wer: answers.wer }}
          onSubmit={advance}
          onBack={back}
          showBack={showBack}
        />
      );
      break;
    case "programme":
      body = (
        <ProgrammeStep
          step={step}
          initial={{ chips: answers.programmeChips ?? [], text: answers.programmeText ?? "" }}
          onSubmit={({ chips, text }) => advance({ programmeChips: chips, programmeText: text })}
          onBack={back}
          showBack={showBack}
        />
      );
      break;
    case "choice":
      body = (
        <Question
          step={step}
          onAnswer={(value) => advance({ [step.id]: value } as PartialAnswers)}
          onBack={back}
          showBack={showBack}
        />
      );
      break;
  }

  const anteil = `${((index + 1) / screens.length) * 100}%`;
  return (
    <>
      <p className="max-w-3xl text-balance text-lg md:text-xl">{PAGE_UI.sub}</p>
      <div className={`${KARTE} mt-7 scroll-mt-24 bg-gletscher p-5 sm:p-6 md:mt-10 md:p-10`}>
        <div className="flex items-center gap-4">
          <p role="status" aria-live="polite" className="shrink-0 text-sm font-bold text-vrelo-petrol">
            {WIZARD_UI.progress(index + 1, screens.length)}
          </p>
          <div aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-papier">
            <div className="h-full rounded-full bg-vrelo-petrol transition-[width] duration-300 motion-reduce:transition-none" style={{ width: anteil }} />
          </div>
        </div>
        <div ref={stepRef} tabIndex={-1} className="mt-6 outline-none">
          {body}
        </div>
        {index === 0 ? <p className="mt-6 text-sm text-vrelo-petrol">{RESULT_UI.privacyLine}</p> : null}
      </div>
    </>
  );
}
