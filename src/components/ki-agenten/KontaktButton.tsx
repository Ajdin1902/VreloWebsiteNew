import { Suspense } from "react";
import { CTAButton } from "@/components/CTAButton";
import { CHECK_CTA, kontaktHref, type CheckSrc } from "@/lib/prozessCheckCta";
import { KontaktButtonClient } from "./KontaktButtonClient";

// The Erstgespräch button of /leistungen/ki-agenten. A visitor who came from a
// LinkedIn post or the film (?src=linkedin) books with that source, so the
// channel stays measurable; otherwise the page's own src. The server render
// shows the page's src until the client has read the URL.
export function KontaktButton({
  src,
  tone,
  variant,
}: {
  src: CheckSrc;
  tone?: "papier" | "dark" | "petrol";
  variant?: "primary" | "inverse";
}) {
  return (
    <Suspense
      fallback={
        <CTAButton href={kontaktHref(src)} tone={tone} variant={variant}>
          {CHECK_CTA.directLabel}
        </CTAButton>
      }
    >
      <KontaktButtonClient src={src} tone={tone} variant={variant} />
    </Suspense>
  );
}
