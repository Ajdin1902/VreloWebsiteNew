import type { Feld } from "@/lib/kiAgenten";

// The team PDF's colour fields as static Tailwind classes (never built from
// strings, or Tailwind drops them). Dark fields carry papier text, light ones
// tiefes-wasser; the tick is decorative.
export const FELD: Record<Feld, { bg: string; text: string; muted: string; linie: string; haken: string; initiale: string }> = {
  "tiefes-wasser": { bg: "bg-tiefes-wasser", text: "text-papier", muted: "text-gletscher/75", linie: "border-gletscher/20", haken: "text-honig", initiale: "text-honig" },
  "vrelo-petrol": { bg: "bg-vrelo-petrol", text: "text-papier", muted: "text-gletscher/80", linie: "border-gletscher/25", haken: "text-honig", initiale: "text-honig" },
  gletscher: { bg: "bg-gletscher", text: "text-tiefes-wasser", muted: "text-vrelo-petrol", linie: "border-tiefes-wasser/15", haken: "text-ember", initiale: "text-ember" },
  sonnenlicht: { bg: "bg-sonnenlicht", text: "text-tiefes-wasser", muted: "text-ember", linie: "border-tiefes-wasser/15", haken: "text-ember", initiale: "text-ember" },
  honig: { bg: "bg-honig", text: "text-tiefes-wasser", muted: "text-tiefes-wasser/75", linie: "border-tiefes-wasser/20", haken: "text-tiefes-wasser", initiale: "text-vrelo-petrol" },
};

/** The PDF's headline: extra bold, tight tracking. */
export const TITEL = "font-extrabold tracking-[-0.035em] leading-[0.95]";
export const KICKER = "text-xs font-bold uppercase tracking-[0.1em]";
export const KARTE = "rounded-[22px] overflow-hidden";
