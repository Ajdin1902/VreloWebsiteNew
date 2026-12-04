"use client";

import { useState } from "react";
import type { Step } from "@/lib/prozessCheck";
import { frageTitel, hinweis, inputClass, unterfrage } from "./ui";
import { CheckList, toggle } from "./MultiChoice";
import { StepNav } from "./StepNav";

// Chips plus a free-text field. Raw input only: the server merges and caps.
export function ProgrammeStep({
  step,
  initial,
  onSubmit,
  onBack,
  showBack,
}: {
  step: Extract<Step, { kind: "programme" }>;
  initial: { chips: string[]; text: string };
  onSubmit: (v: { chips: string[]; text: string }) => void;
  onBack: () => void;
  showBack: boolean;
}) {
  const [chips, setChips] = useState(initial.chips);
  const [text, setText] = useState(initial.text);
  return (
    <div>
      <h2 id="pc-frage-programme" className={frageTitel}>
        {step.label}
      </h2>
      <CheckList
        options={step.chips.map((c) => ({ value: c, label: c }))}
        value={chips}
        onToggle={(c) => setChips((p) => toggle(p, c))}
        labelledBy="pc-frage-programme"
        kurz
      />
      <label htmlFor="pc-programme-text" className={`mt-7 block ${unterfrage}`}>
        {step.textLabel}
      </label>
      <p className={`mt-1 ${hinweis}`}>{step.textHint}</p>
      <input
        id="pc-programme-text"
        type="text"
        maxLength={200}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={`mt-2 ${inputClass}`}
      />
      <StepNav onBack={onBack} showBack={showBack} onNext={() => onSubmit({ chips, text })} />
    </div>
  );
}
