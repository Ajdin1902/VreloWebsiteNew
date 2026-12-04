"use client";

import { optionClass, unterfrage } from "./ui";

// One question with one answer, on a screen that asks several.
export function Radios<V extends string>({
  label,
  id,
  options,
  value,
  onPick,
}: {
  label: string;
  id: string;
  options: readonly { value: V; label: string }[];
  value: V | undefined;
  onPick: (v: V) => void;
}) {
  const kurz = options.every((o) => o.label.length <= 14);
  return (
    <div className="mt-7">
      <p id={id} className={unterfrage}>
        {label}
      </p>
      <ul role="radiogroup" aria-labelledby={id} className={`mt-3 grid gap-2 sm:gap-3 ${kurz ? "grid-cols-2" : ""} ${options.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o) => (
          <li key={o.value}>
            <button type="button" role="radio" aria-checked={value === o.value} className={`${optionClass} h-full`} onClick={() => onPick(o.value)}>
              {o.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
