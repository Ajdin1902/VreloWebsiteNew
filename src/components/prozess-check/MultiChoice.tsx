"use client";

import { useState } from "react";
import type { Step } from "@/lib/prozessCheck";
import { frageTitel, hinweis, optionClass } from "./ui";
import { StepNav } from "./StepNav";

export function toggle<T>(list: readonly T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

/** Bare checkbox list (role=checkbox + aria-checked), shared by the multi-select steps. */
export function CheckList({
  options,
  value,
  onToggle,
  labelledBy,
  kurz,
}: {
  options: readonly { value: string; label: string }[];
  value: readonly string[];
  onToggle: (v: string) => void;
  labelledBy: string;
  /** One or two words each: they sit side by side instead of one per line. */
  kurz?: boolean;
}) {
  return (
    <ul role="group" aria-labelledby={labelledBy} className={`mt-4 gap-2 ${kurz ? "grid grid-cols-2 sm:flex sm:flex-wrap" : "grid sm:grid-cols-2 sm:gap-3"}`}>
      {options.map((o) => (
        <li key={o.value}>
          <button
            type="button"
            role="checkbox"
            aria-checked={value.includes(o.value)}
            className={`${optionClass} ${kurz ? "h-full max-sm:gap-2 max-sm:px-3" : ""}`}
            onClick={() => onToggle(o.value)}
          >
            <span
              aria-hidden
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 text-xs font-extrabold leading-none ${value.includes(o.value) ? "border-honig bg-honig text-tiefes-wasser" : "border-vrelo-petrol"}`}
            >
              {value.includes(o.value) ? "✓" : null}
            </span>
            {o.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

// Multi-select step: Weiter stays disabled until at least one item is picked.
export function MultiChoice<V extends string>({
  step,
  initial,
  onSubmit,
  onBack,
  showBack,
}: {
  step: Extract<Step, { kind: "multi" }>;
  initial: readonly V[];
  onSubmit: (value: V[]) => void;
  onBack: () => void;
  showBack: boolean;
}) {
  const [value, setValue] = useState<V[]>([...initial]);
  const headingId = `pc-frage-${step.id}`;
  return (
    <div>
      <h2 id={headingId} className={frageTitel}>
        {step.label}
      </h2>
      <p className={`mt-3 ${hinweis}`}>{step.hint}</p>
      <CheckList
        options={step.options}
        value={value}
        onToggle={(v) => setValue((prev) => toggle(prev, v as V))}
        labelledBy={headingId}
      />
      <StepNav onBack={onBack} showBack={showBack} onNext={() => onSubmit(value)} nextDisabled={value.length === 0} />
    </div>
  );
}
