import Link from "next/link";
import type { ReactNode } from "react";

export function CTAButton({
  href,
  children = "Zeit zurückgewinnen",
  variant = "primary",
  tone = "papier",
  size = "default",
}: {
  href: string;
  children?: ReactNode;
  variant?: "primary" | "ghost" | "inverse";
  tone?: "papier" | "dark" | "petrol";
  // compact = the mobile header button beside the burger: tighter padding, no
  // wrap (a hyphenated label like „Prozess-Check“ must stay on one line), and
  // no arrow circle, so logo + button + burger fit at 320px.
  size?: "default" | "compact";
}) {
  const compact = size === "compact";
  const offset =
    tone === "dark"
      ? "focus-visible:ring-offset-tiefes-wasser"
      : tone === "petrol"
        ? "focus-visible:ring-offset-vrelo-petrol"
        : "focus-visible:ring-offset-papier";
  const base = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg ${compact ? "whitespace-nowrap px-3" : "px-5"} py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${offset} focus-visible:ring-amber`;
  // inverse = navy fill for warm/light surfaces (e.g. the ClosingCta warm band)
  // where amber would blend; the resting shadow lifts it off the warm bg.
  const styles =
    variant === "primary"
      ? "bg-amber text-tiefes-wasser hover:bg-honig"
      : variant === "inverse"
        ? "bg-tiefes-wasser text-papier shadow-deepwater hover:bg-vrelo-petrol"
        : "border border-stein text-tiefes-wasser hover:bg-gletscher";
  // Sheen-sweep + lift on hover, filled variants only (defined in globals.css, motion-safe).
  const filled = variant === "primary" || variant === "inverse";
  const fx = filled ? " cta-fx" : "";
  return (
    <Link href={href} className={`${base} ${styles}${fx}`}>
      <span className="relative z-[1]">{children}</span>
      {filled && !compact ? (
        // Button-in-button trailing arrow: nested circle that shifts on hover.
        // aria-hidden so the accessible name stays the label text. The circle
        // tint flips to light on the navy inverse fill.
        <span
          aria-hidden="true"
          className={`relative z-[1] flex h-5 w-5 items-center justify-center rounded-full ${
            variant === "inverse" ? "bg-papier/15" : "bg-tiefes-wasser/10"
          } text-xs leading-none transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:group-hover:translate-x-0.5`}
        >
          {/* Plus Jakarta Sans draws → entirely above the baseline, which lands
              its ink ~1.75px below the flex-centered line box's middle — nudge
              up so the glyph is optically centered in the circle. */}
          <span className="relative -top-[1.75px]">→</span>
        </span>
      ) : null}
    </Link>
  );
}
