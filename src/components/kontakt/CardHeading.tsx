import { TITEL } from "@/components/ki-agenten/felder";

// The form card's heading + reassurance line. Shared by the form (ContactForm)
// and the unconfigured fallback (page.tsx) so they stay in sync, and so the
// success view (ContactSuccess) can replace it cleanly on submit.
export function CardHeading() {
  return (
    <div>
      <h2 className={`text-3xl text-tiefes-wasser md:text-5xl ${TITEL}`}>Schreib mir.</h2>
      <p className="mt-4 text-pretty text-lg text-tiefes-wasser">
        Ein, zwei Sätze genügen. Ich antworte persönlich, meist innerhalb von ein, zwei Werktagen.
      </p>
    </div>
  );
}
