"use client";

import { useSearchParams } from "next/navigation";
import { CTAButton } from "@/components/CTAButton";
import { CHECK_CTA, checkHref, kontaktHref, withSrc, type CheckSrc } from "@/lib/prozessCheckCta";

// Reads ?src= on the client so the page stays static (same idea as vorlagen/SrcLink).
export function KontaktButtonClient({
  src,
  tone,
  variant,
  size,
  fahrplan,
}: {
  src: CheckSrc;
  tone?: "papier" | "dark" | "petrol";
  variant?: "primary" | "inverse";
  size?: "default" | "compact";
  fahrplan?: boolean;
}) {
  const params = useSearchParams();
  return (
    <CTAButton href={withSrc(fahrplan ? checkHref(src) : kontaktHref(src), params?.get("src"))} tone={tone} variant={variant} size={size}>
      {fahrplan ? CHECK_CTA.fahrplanLabel : size === "compact" ? CHECK_CTA.directShort : CHECK_CTA.directLabel}
    </CTAButton>
  );
}
