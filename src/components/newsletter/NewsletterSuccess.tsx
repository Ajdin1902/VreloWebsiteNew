// After sending: the form card keeps its place and says what to do next.
import { TITEL } from "@/components/ki-agenten/felder";
import { NEWSLETTER } from "@/lib/newsletterSeite";

export function NewsletterSuccess() {
  const { titel, text, spam } = NEWSLETTER.gesendet;
  return (
    <div role="status">
      <p className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{titel}</p>
      <p className="mt-5 text-pretty text-lg leading-snug">{text}</p>
      <p className="mt-4 text-pretty">{spam}</p>
    </div>
  );
}
