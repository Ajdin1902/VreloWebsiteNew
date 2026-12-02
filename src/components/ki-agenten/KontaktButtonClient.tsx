"use client";

import { useSearchParams } from "next/navigation";
import { CTAButton } from "@/components/CTAButton";
import { CHECK_CTA, kontaktHref, withSrc, type CheckSrc } from "@/lib/prozessCheckCta";

// Reads ?src= on the client so the page stays static (same idea as vorlagen/SrcLink).
export function KontaktButtonClient({
  src,
  tone,
  variant,
  size,
}: {
  src: CheckSrc;
  tone?: "papier" | "dark" | "petrol";
  variant?: "primary" | "inverse";
  size?: "default" | "compact";
}) {
  const params = useSearchParams();
  return (
    <CTAButton href={withSrc(kontaktHref(src), params?.get("src"))} tone={tone} variant={variant} size={size}>
      {size === "compact" ? CHECK_CTA.directShort : CHECK_CTA.directLabel}
    </CTAButton>
  );
}
