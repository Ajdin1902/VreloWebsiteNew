import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import type { CheckSrc } from "@/lib/prozessCheckCta";
import { VORLAGEN } from "@/lib/vorlagen";

// The close of /vorlagen and of every public Bauplan.
export function BauplanAbschluss({ src }: { src: CheckSrc }) {
  return <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...VORLAGEN.abschluss }} src={src} telefon={KARTE.phone} />;
}
