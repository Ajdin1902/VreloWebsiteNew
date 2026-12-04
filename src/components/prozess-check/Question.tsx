// src/components/prozess-check/Question.tsx
"use client";

import { WIZARD_UI, type Step } from "@/lib/prozessCheck";
import { backBtn, frageTitel, optionClass } from "./ui";

// Renders a single choice step. Choice clicks advance immediately (the parent
// appends the answer and moves on). The grid step is handled by the parent via
// HoursGrid, never here.
export function Question({
  step,
  onAnswer,
  onBack,
  showBack,
}: {
  step: Extract<Step, { kind: "choice" }>;
  onAnswer: (value: string) => void;
  onBack: () => void;
  showBack: boolean;
}) {
  const headingId = `pc-frage-${step.id}`;

  return (
    <div>
      <h2 id={headingId} className={frageTitel}>
        {step.label}
      </h2>

      <ul role="group" aria-labelledby={headingId} className="mt-6 grid gap-2 sm:grid-cols-2 sm:gap-3">
        {step.options.map((o) => (
          <li key={o.value}>
            <button type="button" className={optionClass} onClick={() => onAnswer(o.value)}>
              {o.label}
            </button>
          </li>
        ))}
      </ul>

      {showBack ? (
        <button
          type="button"
          onClick={onBack}
          className={`mt-8 ${backBtn}`}
        >
          {WIZARD_UI.back}
        </button>
      ) : null}
    </div>
  );
}
