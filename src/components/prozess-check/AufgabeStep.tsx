"use client";

import { useState } from "react";
import type { Kanal, Menge, Step, Wer } from "@/lib/prozessCheck";
import { frageTitel, unterfrage } from "./ui";
import { CheckList, toggle } from "./MultiChoice";
import { Radios } from "./Radios";
import { StepNav } from "./StepNav";

type Value = { kanaele: Kanal[]; menge?: Menge; wer?: Wer };

// One screen, three groups: how it comes in (multi), how often, who does it.
export function AufgabeStep({
  step,
  initial,
  onSubmit,
  onBack,
  showBack,
}: {
  step: Extract<Step, { kind: "aufgabe" }>;
  initial: Value;
  onSubmit: (v: { kanaele: Kanal[]; menge: Menge; wer: Wer }) => void;
  onBack: () => void;
  showBack: boolean;
}) {
  const [v, setV] = useState<Value>(initial);
  return (
    <div>
      <h2 className={frageTitel}>{step.label}</h2>
      <div className="mt-6">
        <p id="pc-aufgabe-kanal" className={unterfrage}>
          {step.kanalLabel}
        </p>
        <CheckList
          options={step.kanaele}
          value={v.kanaele}
          onToggle={(k) => setV((p) => ({ ...p, kanaele: toggle(p.kanaele, k as Kanal) }))}
          labelledBy="pc-aufgabe-kanal"
          kurz
        />
      </div>
      <Radios label={step.mengeLabel} id="pc-aufgabe-menge" options={step.menge} value={v.menge} onPick={(menge) => setV((p) => ({ ...p, menge }))} />
      <Radios label={step.werLabel} id="pc-aufgabe-wer" options={step.wer} value={v.wer} onPick={(wer) => setV((p) => ({ ...p, wer }))} />
      <StepNav
        onBack={onBack}
        showBack={showBack}
        fehlt
        nextDisabled={v.kanaele.length === 0 || !v.menge || !v.wer}
        onNext={() => v.menge && v.wer && onSubmit({ kanaele: v.kanaele, menge: v.menge, wer: v.wer })}
      />
    </div>
  );
}
