"use client";

import { useState } from "react";
import type { Screen } from "@/lib/prozessCheck";
import { Radios } from "./Radios";
import { StepNav } from "./StepNav";
import { frageTitel, hinweis, inputClass, unterfrage } from "./ui";

type Werte = Record<string, string | undefined>;

// Several short questions on one screen (his day, his business). The choices are needed, text and website are not.
export function GruppeStep({
  screen,
  initial,
  onSubmit,
  onBack,
  showBack,
}: {
  screen: Screen;
  initial: Werte;
  onSubmit: (v: Werte) => void;
  onBack: () => void;
  showBack: boolean;
}) {
  const [werte, setWerte] = useState<Werte>(() => Object.fromEntries(screen.steps.map((s) => [s.id, initial[s.id]])));
  const setze = (id: string, v: string) => setWerte((p) => ({ ...p, [id]: v }));
  return (
    <div>
      <h2 className={frageTitel}>{screen.titel}</h2>
      {screen.steps.map((s) => {
        const id = `pc-${s.id}`;
        if (s.kind === "choice") {
          return <Radios key={s.id} label={s.label} id={id} options={s.options as readonly { value: string; label: string }[]} value={werte[s.id]} onPick={(v) => setze(s.id, v)} />;
        }
        if (s.kind !== "text" && s.kind !== "url") return null;
        const feld = { id, value: werte[s.id] ?? "", "aria-describedby": `${id}-hinweis`, className: `mt-3 ${inputClass}` };
        return (
          <div key={s.id} className="mt-7">
            <label htmlFor={id} className={unterfrage}>
              {s.label}
            </label>
            <p id={`${id}-hinweis`} className={`mt-1 ${hinweis}`}>
              {s.hint}
            </p>
            {s.kind === "text" ? (
              <textarea {...feld} rows={4} maxLength={s.maxLength} onChange={(e) => setze(s.id, e.target.value)} />
            ) : (
              <input {...feld} type="url" inputMode="url" autoComplete="url" maxLength={200} onChange={(e) => setze(s.id, e.target.value)} />
            )}
          </div>
        );
      })}
      <StepNav
        onBack={onBack}
        showBack={showBack}
        fehlt
        nextDisabled={screen.steps.some((s) => s.kind === "choice" && !werte[s.id])}
        onNext={() => onSubmit(Object.fromEntries(Object.entries(werte).map(([k, v]) => [k, v?.trim()])))}
      />
    </div>
  );
}
