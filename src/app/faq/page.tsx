import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import { FAQ_SEITE, faqGroups } from "@/lib/faq";
import { faqPageLd, breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: canonical("/faq") },
  title: "Häufige Fragen",
  description:
    "Was eine Automatisierung kostet, wie sie abläuft und was mit deinen Daten passiert: kurze Antworten für Betriebe und Unternehmen.",
};

// The homepage's look (Ajdin 2026-12-02): headline, three cards, the close.
export default function FaqPage() {
  return (
    <>
      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 pt-8 md:pt-16">
          <p className={`${KICKER} text-vrelo-petrol`}>{FAQ_SEITE.kicker}</p>
          <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{FAQ_SEITE.titel}</h1>
          <div className="mt-7 md:mt-10">
            <FaqAccordion groups={faqGroups} />
          </div>
        </div>
      </div>
      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...FAQ_SEITE.abschluss }} src={CHECK_SRC.faq} telefon={KARTE.phone} />
      <JsonLd data={faqPageLd()} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "FAQ", path: "/faq" }])} />
    </>
  );
}
