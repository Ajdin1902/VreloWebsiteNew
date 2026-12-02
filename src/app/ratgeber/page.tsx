// src/app/ratgeber/page.tsx
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import { RatgeberIndex } from "@/components/ratgeber/RatgeberIndex";
import { breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { getAllArticles } from "@/lib/ratgeber";
import { RATGEBER_SEITE } from "@/lib/ratgeberSeite";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: canonical("/ratgeber") },
  title: RATGEBER_SEITE.meta.title,
  description: RATGEBER_SEITE.meta.description,
};

// The homepage's look (Ajdin 2026-12-02): headline, newest article, six more, the rest behind a button.
export default function RatgeberPage() {
  const { kicker, titel, abschluss } = RATGEBER_SEITE;
  return (
    <>
      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 pt-8 md:pt-16">
          <p className={`${KICKER} text-vrelo-petrol`}>{kicker}</p>
          <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{titel}</h1>
          <div className="mt-7 md:mt-10">
            <RatgeberIndex articles={getAllArticles()} />
          </div>
        </div>
      </div>
      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...abschluss }} src={CHECK_SRC.ratgeber} telefon={KARTE.phone} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Start", path: "/" },
          { name: "Ratgeber", path: "/ratgeber" },
        ])}
      />
    </>
  );
}
