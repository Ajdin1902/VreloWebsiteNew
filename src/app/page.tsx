// The homepage (Ajdin 2026-12-02): the film, the owner's day, more work than
// people, Harmonie, the eight by department, one real assistant at work,
// references, who builds it, the first steps, the
// close. Copy: src/lib/home.ts. Plain paper, colour only in the cards.
import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { Alltag } from "@/components/home/Alltag";
import { MehrArbeit } from "@/components/home/MehrArbeit";
import { Harmonie } from "@/components/home/Harmonie";
import { Abteilungen } from "@/components/home/Abteilungen";
import { Beispiel } from "@/components/home/Beispiel";
import { Referenzen } from "@/components/home/Referenzen";
import { Ich } from "@/components/home/Ich";
import { SoStarten } from "@/components/home/SoStarten";
import { Fragen } from "@/components/home/Fragen";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { JsonLd } from "@/components/JsonLd";
import { HOME } from "@/lib/home";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { professionalServiceLd, breadcrumbLd } from "@/lib/jsonld";
import { canonical } from "@/lib/site";

// The title stays the layout's (the search words); the description says what the page now shows.
export const metadata: Metadata = {
  description:
    "KI-Assistenten und Prozessautomatisierung für Betriebe und Unternehmen aus Regensburg und der Oberpfalz. Digitale Assistenten übernehmen den täglichen Kleinkram. Du fängst mit einem an und hast abends den Kopf frei.",
  alternates: { canonical: canonical("") },
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <Alltag />
      <MehrArbeit />
      <Harmonie />
      <Abteilungen />
      <Beispiel />
      <Referenzen {...HOME.referenzen} />
      <Ich />
      <SoStarten />
      <Fragen />
      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...HOME.abschluss }} src={CHECK_SRC.homeClose} fahrplan />
      <JsonLd data={professionalServiceLd()} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }])} />
    </>
  );
}
