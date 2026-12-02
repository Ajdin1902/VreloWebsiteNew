// src/app/leistungen/ki-agenten/page.tsx
//
// The eight digital assistants (Ajdin 2026-12-01) in the look of the team PDF:
// hero, a real assistant, the eight, what changes, the last word, the close that books the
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
import { referenzAnchorId, referenzen } from "@/lib/referenzen";
import { Beispiel } from "@/components/home/Beispiel";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Stimme } from "@/components/referenzen/Stimme";
import { KARTE } from "@/lib/karte";
import { breadcrumbLd } from "@/lib/jsonld";
import { canonical } from "@/lib/site";

const mdz = referenzen.find((r) => r.slug === "mdz")!;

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
      {/* The proof first: a real assistant, then its owner. */}
      <Beispiel />
      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6">
          {/* Without the family tie here (Ajdin 2026-12-02); the linked case names it. */}
          <Stimme r={{ ...mdz, familie: undefined }} farbe="bg-honig" />
          <p className="mt-4">
            <WeiterLink href={`/referenzen#${referenzAnchorId(mdz.slug)}`}>MDZ im Detail ansehen</WeiterLink>
          </p>
        </div>
      </div>
      <AssistentenRaster assistenten={k.assistenten} />
      <ErgebnisKarten ergebnisse={k.ergebnisse} />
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
