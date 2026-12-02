import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import type { Referenz } from "@/lib/referenzen";

// Velp's chain, step by step: /referenzen and /leistungen/prozessautomatisierung.
export function Ablauf({ schritte }: { schritte: NonNullable<Referenz["ablauf"]> }) {
  return (
    <ol className="mt-8 grid gap-2 text-tiefes-wasser lg:mt-12 lg:grid-cols-5 lg:gap-3">
      {schritte.map((s, i) => (
        <li key={s.werkzeug} className="flex items-center gap-4 rounded-2xl bg-papier p-4 lg:flex-col lg:items-start lg:gap-3">
          <span aria-hidden className={`w-6 shrink-0 text-3xl text-ember ${TITEL}`}>
            {i + 1}
          </span>
          <span>
            <span className={`block text-vrelo-petrol ${KICKER}`}>{s.werkzeug}</span>
            <span className="mt-1 block text-pretty font-bold leading-snug">{s.titel}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
