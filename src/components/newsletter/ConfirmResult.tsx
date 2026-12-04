// src/components/newsletter/ConfirmResult.tsx
import Image from "next/image";
import Link from "next/link";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { NEWSLETTER } from "@/lib/newsletterSeite";
import type { ConfirmResultData } from "@/app/newsletter/confirm";

// The page behind the link in the confirmation mail: one card, the result is the headline.
export function ConfirmResult({ status }: { status: ConfirmResultData["status"] }) {
  const { ok, invalid } = NEWSLETTER.bestaetigt;
  const { titel, text } = NEWSLETTER.bestaetigt[status];
  const { reihe, reiheAlt } = KI_AGENTEN.abschluss;
  return (
    <div className={`${KARTE} bg-gletscher p-6 text-tiefes-wasser md:p-12`}>
      <div role="status">
        <h1 className={`text-balance text-4xl md:text-6xl ${TITEL}`}>{titel}</h1>
        <p className="mt-5 max-w-xl text-pretty text-lg md:text-xl">{text}</p>
      </div>
      {status === "ok" ? (
        <>
          <p className="mt-4 max-w-xl text-pretty">{ok.spam}</p>
          <Image src={reihe} alt={reiheAlt} width={2000} height={282} sizes="(min-width: 1024px) 1010px, 100vw" className="mt-10 h-auto w-full rounded-2xl" />
        </>
      ) : null}
      {status === "invalid" ? (
        <Link
          href="/newsletter"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-tiefes-wasser px-7 font-semibold text-papier transition-colors hover:bg-vrelo-petrol focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tiefes-wasser focus-visible:ring-offset-2 focus-visible:ring-offset-gletscher"
        >
          {invalid.link}
        </Link>
      ) : null}
    </div>
  );
}
