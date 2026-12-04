"use client";

import { WIZARD_UI } from "@/lib/prozessCheck";
import { backBtn, primaryBtn } from "./ui";

// Back left, continue right (forward = right).
export function StepNav({
  onBack,
  showBack,
  onNext,
  nextDisabled,
  fehlt,
}: {
  onBack: () => void;
  showBack: boolean;
  onNext: () => void;
  nextDisabled?: boolean;
  /** Says why Weiter is off, on screens with several questions. */
  fehlt?: boolean;
}) {
  return (
    <div className="mt-8">
      {nextDisabled && fehlt ? <p className="mb-3 text-right text-sm text-vrelo-petrol">{WIZARD_UI.fehlt}</p> : null}
      <div className="flex items-center justify-between gap-3">
        {showBack ? (
          <button type="button" onClick={onBack} className={backBtn}>
            {WIZARD_UI.back}
          </button>
        ) : (
          <span />
        )}
        <button type="button" className={primaryBtn} onClick={onNext} disabled={nextDisabled}>
          {WIZARD_UI.next}
        </button>
      </div>
    </div>
  );
}
