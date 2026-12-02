// The homepage (Ajdin 2026-12-02): the film, the owner's day, more work than
// people, Harmonie, the eight by department, references, the first steps, the
// close. Copy: src/lib/home.ts. Plain paper, colour only in the cards.
import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { Alltag } from "@/components/home/Alltag";
import { MehrArbeit } from "@/components/home/MehrArbeit";
import { Harmonie } from "@/components/home/Harmonie";
import { Abteilungen } from "@/components/home/Abteilungen";
import { Referenzen } from "@/components/home/Referenzen";
import { SoStarten } from "@/components/home/SoStarten";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { JsonLd } from "@/components/JsonLd";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { professionalServiceLd, breadcrumbLd } from "@/lib/jsonld";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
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
      <Referenzen />
      <SoStarten />
      <Abschluss abschluss={KI_AGENTEN.abschluss} src={CHECK_SRC.homeClose} />
      <JsonLd data={professionalServiceLd()} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }])} />
    </>
  );
}
