// src/app/leistungen/ki-agenten/page.tsx
//
// The eight digital assistants (Ajdin 2026-12-01) in the look of the team PDF:
// hero, what it means, the eight, the last word, the close that books the
// Erstgespräch. Where LinkedIn and the film send people. With their names
// since 2026-12-02; the site calls them KI-Assistenten, the address stays. Copy: src/lib/kiAgenten.ts.
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { AgentenHero } from "@/components/ki-agenten/AgentenHero";
import { ErgebnisKarten } from "@/components/ki-agenten/ErgebnisKarten";
import { AssistentenRaster } from "@/components/ki-agenten/AssistentenRaster";
import { LetztesWort } from "@/components/ki-agenten/LetztesWort";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KI_AGENTEN, KI_AGENTEN_PATH } from "@/lib/kiAgenten";
import { KARTE } from "@/lib/karte";
import { breadcrumbLd } from "@/lib/jsonld";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: KI_AGENTEN.metaTitle,
  description: KI_AGENTEN.metaDescription,
  alternates: { canonical: canonical(KI_AGENTEN_PATH) },
};

export default function KiAgentenPage() {
  const k = KI_AGENTEN;
  return (
    <>
      <AgentenHero hero={k.hero} src={k.src} />
      <ErgebnisKarten ergebnisse={k.ergebnisse} />
      <AssistentenRaster assistenten={k.assistenten} />
      <LetztesWort letztesWort={k.letztesWort} />
      <Abschluss abschluss={k.abschluss} src={k.src} telefon={KARTE.phone} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: k.title, path: KI_AGENTEN_PATH },
        ])}
      />
    </>
  );
}
