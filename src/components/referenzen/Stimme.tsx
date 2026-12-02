import Image from "next/image";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import type { Referenz } from "@/lib/referenzen";

// One owner's words with logo, name and, for MDZ, the family tie (UWG §5).
export function Stimme({ r, farbe }: { r: Referenz; farbe: string }) {
  return (
    <figure className={`${KARTE} flex flex-col justify-between gap-8 p-6 md:p-10 ${farbe}`}>
      <blockquote className={`text-balance text-2xl md:text-4xl ${TITEL} !leading-[1.12]`}>{r.stimme.text}</blockquote>
      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Image src={r.logo.src} alt={r.name} width={r.logo.width} height={r.logo.height} className="h-12 w-auto rounded-md" />
        <span>
          <span className="block font-bold">{r.stimme.name}</span>
          <span className="block text-sm">{[r.name, r.label, r.familie].filter(Boolean).join(" · ")}</span>
        </span>
      </figcaption>
    </figure>
  );
}
