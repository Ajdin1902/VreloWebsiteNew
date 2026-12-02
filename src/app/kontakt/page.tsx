import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { ContactForm } from "@/components/kontakt/ContactForm";
import { CardHeading } from "@/components/kontakt/CardHeading";
import { SchedulerEmbed } from "@/components/kontakt/SchedulerEmbed";
import { SchedulerFromUrl } from "@/components/kontakt/SchedulerFromUrl";
import { lightLinkClass } from "@/components/kontakt/onDarkLink";
import { isContactConfigured, contactTo, calLink } from "@/lib/contact";
import { breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KONTAKT } from "@/lib/kontakt";
import { portraits } from "@/lib/portraits";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: canonical("/kontakt") },
  title: "Kontakt",
  description:
    "Such dir einen Termin aus, ruf an oder schreib mir, was dich täglich Zeit kostet. Ich sage dir ehrlich, ob und wie ich helfen kann.",
};

const direktLink =
  "flex min-h-11 w-fit items-center rounded-sm font-bold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol";

// The homepage's look (Ajdin 2026-12-02): booking first, because every call button leads here.
export default function KontaktPage() {
  const { eyebrow, titel, text, termin, direkt } = KONTAKT;
  const to = contactTo();
  return (
    <div className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-24 md:pt-16">
        <p className={`${KICKER} text-vrelo-petrol`}>{eyebrow}</p>
        <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{titel}</h1>
        <p className="mt-4 text-pretty text-lg md:text-xl">{text}</p>

        {/* Once the Cal.com calendar is open (data-kalender) it takes the full row and his card moves below. */}
        <div className="group/k mt-7 grid gap-3 sm:gap-4 md:mt-10 lg:grid-cols-3">
          <section className={`${FORM} bg-vrelo-petrol p-6 text-papier md:p-10 lg:col-span-2 lg:group-has-[[data-kalender]]/k:col-span-3`}>
            <p className={`${KICKER} text-honig`}>{termin.kicker}</p>
            <h2 className={`mt-3 text-balance text-3xl md:text-5xl ${TITEL}`}>{termin.titel}</h2>
            <ul className="mb-7 mt-5 space-y-3 text-lg leading-snug">
              {termin.punkte.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-honig" />
                  <span className="text-pretty">{p}</span>
                </li>
              ))}
            </ul>
            <Suspense fallback={<SchedulerEmbed calLink={calLink()} bare />}>
              <SchedulerFromUrl calLink={calLink()} />
            </Suspense>
          </section>

          <section className={`${FORM} flex flex-col bg-gletscher sm:flex-row lg:flex-col lg:group-has-[[data-kalender]]/k:col-span-3 lg:group-has-[[data-kalender]]/k:flex-row`}>
            <Image
              src={portraits.sitzend.src}
              alt={portraits.sitzend.alt}
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 240px, 100vw"
              className="h-60 w-full object-cover object-top sm:h-auto sm:w-60 lg:h-48 lg:w-full lg:group-has-[[data-kalender]]/k:h-auto lg:group-has-[[data-kalender]]/k:w-60"
            />
            <div className="p-6 md:p-8">
              <h2 className={`text-2xl md:text-3xl ${TITEL}`}>{direkt.titel}</h2>
              <p className="mt-3 text-lg leading-snug">{direkt.text}</p>
              <a href={`tel:${KARTE.phone.replace(/\s+/g, "")}`} className={`${direktLink} mt-3 whitespace-nowrap text-xl`}>
                {KARTE.phone}
              </a>
              <a href={`mailto:${direkt.mail}`} className={direktLink}>
                {direkt.mail}
              </a>
            </div>
          </section>

          <section className={`${FORM} relative bg-sonnenlicht p-6 md:p-10 lg:col-span-3`}>
            {isContactConfigured() ? (
              <ContactForm />
            ) : (
              <>
                <CardHeading />
                <p className="mt-6">
                  {to ? (
                    <>
                      Schreib mir direkt:{" "}
                      <a href={`mailto:${to}`} className={lightLinkClass}>
                        {to}
                      </a>
                      .
                    </>
                  ) : (
                    "Ruf mich an oder schreib mir. Das Formular schalte ich in Kürze frei."
                  )}
                </p>
              </>
            )}
          </section>
        </div>
      </div>

      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Kontakt", path: "/kontakt" }])} />
    </div>
  );
}
