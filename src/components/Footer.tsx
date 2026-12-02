import Link from "next/link";
import { navLinks } from "@/lib/nav";
import { BrandWord } from "@/components/BrandWord";
import { BrandLockup } from "@/components/BrandLockup";
import { LinkedInMark } from "@/components/LinkedInMark";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { isNewsletterConfigured } from "@/lib/newsletter";
import { linkedinUrl, linkedinProfileUrl } from "@/lib/site";
import { REGENSBURG, REGENSBURG_PATH } from "@/lib/regensburg";

export function Footer() {
  return (
    <footer className="bg-tiefes-wasser text-gletscher">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <BrandLockup variant="paper" />
          <p className="mt-3 text-sm text-stein">
            Durchdachte Automatisierung für Betriebe und Unternehmen.
          </p>
          {/* The company page, for owners who look Vrelo up before they get in
              touch. Footer, not the homepage close: the close keeps one action.
              One-colour „in“ mark (LinkedIn allows it unaltered to link a page). */}
          {/* One flex row: as two inline-flex links the icon set the first one's baseline and lifted it. */}
          <div className="mt-4 flex items-center gap-4">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vrelo auf LinkedIn"
            className="inline-flex items-center gap-2 rounded-sm text-sm text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
          >
            <LinkedInMark />
            LinkedIn
          </a>
          {/* The founder's own profile next to the page: for „du redest immer mit mir“
              the person is the stronger trust signal (review 2026-11-04). */}
          <a
            href={linkedinProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ajdin Dzafic auf LinkedIn"
            className="inline-flex items-center gap-2 rounded-sm text-sm text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
          >
            Ajdin Dzafic
          </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-sm text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig">
                  {l.label}
                </Link>
              </li>
            ))}
            {/* The local SEO page lives only here and in the sitemap. */}
            <li>
              <Link href={REGENSBURG_PATH} className="rounded-sm text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig">
                {REGENSBURG.footerLabel}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm text-stein">
          <Link
            href="/newsletter"
            className="mb-2 inline-block rounded-sm text-gletscher hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
          >
            Newsletter
          </Link>
          <p className="mb-3">Automatisierungs-Ideen mit KI, ruhig erklärt.</p>
          {isNewsletterConfigured() ? (
            <NewsletterForm compact />
          ) : (
            <Link
              href="/newsletter"
              className="rounded-sm text-honig underline underline-offset-4 hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig"
            >
              Zum Newsletter <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
      <div className="border-t border-vrelo-petrol">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-stein md:flex-row md:items-center md:justify-between">
          <p className="text-base">
            <BrandWord>Vrelo</BrandWord> errichtet die Quelle. Du erlebst den{" "}
            <BrandWord>Merak</BrandWord>-Effekt.
          </p>
          <div className="flex gap-4">
            <Link href="/impressum" className="rounded-sm text-stein hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig">Impressum</Link>
            <Link href="/datenschutz" className="rounded-sm text-stein hover:text-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser focus-visible:ring-honig">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
