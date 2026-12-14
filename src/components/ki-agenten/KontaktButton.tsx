import { Suspense } from "react";
import { CTAButton } from "@/components/CTAButton";
import { CHECK_CTA, checkHref, kontaktHref, type CheckSrc } from "@/lib/prozessCheckCta";
import { KontaktButtonClient } from "./KontaktButtonClient";

// The Erstgespräch button of the header, the homepage and /leistungen/ki-agenten. A visitor who came from a
// LinkedIn post or the film (?src=linkedin) books with that source, so the
// channel stays measurable; otherwise the page's own src. The server render
// shows the page's src until the client has read the URL.
export function KontaktButton({
  src,
  tone,
  variant,
  size,
  fahrplan,
}: {
  src: CheckSrc;
  tone?: "papier" | "dark" | "petrol";
  variant?: "primary" | "inverse";
  /** compact = the phone header: short label beside the burger. */
  size?: "default" | "compact";
  /** Leads to the Prozess-Check (free Fahrplan) instead of the Erstgespräch. */
  fahrplan?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <CTAButton href={fahrplan ? checkHref(src) : kontaktHref(src)} tone={tone} variant={variant} size={size}>
          {fahrplan ? CHECK_CTA.fahrplanLabel : size === "compact" ? CHECK_CTA.directShort : CHECK_CTA.directLabel}
        </CTAButton>
      }
    >
      <KontaktButtonClient src={src} tone={tone} variant={variant} size={size} fahrplan={fahrplan} />
    </Suspense>
  );
}
