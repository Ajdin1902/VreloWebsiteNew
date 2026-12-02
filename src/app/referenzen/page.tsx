import type { Metadata } from "next";
import { Fall } from "@/components/referenzen/Fall";
import { Sicherheit } from "@/components/referenzen/Sicherheit";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { KARTE } from "@/lib/karte";
import { referenzen } from "@/lib/referenzen";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { canonical } from "@/lib/site";

// The homepage's look, kept short (Ajdin 2026-12-02): headline, the two cases, Ajdin's number beside the guarantee, the close.
// No page-level openGraph: the layout's share card stays.
export const metadata: Metadata = {
  alternates: { canonical: canonical("/referenzen") },
  title: "Referenzen",
  description:
    "Zwei Betriebe aus Regensburg, einer davon der Betrieb meines Vaters: was ich gebaut habe und was sich seitdem im Alltag verändert hat.",
};

export default function ReferenzenPage() {
  return (
    <>
      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 pb-2 pt-8 md:pb-4 md:pt-16">
          <h1 className={`text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>Das sagen die Kunden.</h1>
        </div>
      </div>

      {referenzen.map((r) => (
        <Fall key={r.slug} r={r} />
      ))}

      <Sicherheit />

      <Abschluss abschluss={KI_AGENTEN.abschluss} src={CHECK_SRC.referenzen} variant="primary" telefon={KARTE.phone} />

      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Referenzen", path: "/referenzen" }])} />
    </>
  );
}
