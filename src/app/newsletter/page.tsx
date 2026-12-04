// src/app/newsletter/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { isNewsletterConfigured } from "@/lib/newsletter";
import { NEWSLETTER } from "@/lib/newsletterSeite";
import { breadcrumbLd } from "@/lib/jsonld";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: canonical("/newsletter") },
  title: "Newsletter",
  description:
    "Jede Woche eine kurze Mail: eine Idee aus der KI-Welt, ein Tipp zum Ausprobieren und das Meme der Woche. So lernst du KI im Arbeitsalltag kennen, verständlich erklärt.",
};

// The homepage's look (Ajdin 2026-12-04): the form beside the promise, then one real tip, how he uses it and its meme.
export default function NewsletterPage() {
  const { eyebrow, titel, text, form, probe } = NEWSLETTER;
  return (
    <div className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-24 md:pt-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={`${KICKER} text-vrelo-petrol`}>{eyebrow}</p>
            <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{titel}</h1>
            <p className="mt-5 max-w-xl text-pretty text-lg md:text-xl">{text}</p>
          </div>
          <div className={`${KARTE} relative bg-sonnenlicht p-6 md:p-10`}>
            {isNewsletterConfigured() ? <NewsletterForm /> : <p className="text-lg">{form.geschlossen}</p>}
          </div>
        </div>

        <section className="mt-14 md:mt-24">
          <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{probe.heading}</h2>
          <div className="mt-6 grid gap-3 sm:gap-4 md:mt-10 lg:grid-cols-2">
            <article className={`${KARTE} bg-gletscher p-6 md:p-10`}>
              <p className={`${KICKER} text-vrelo-petrol`}>{probe.kicker}</p>
              <h3 className={`mt-3 text-balance text-2xl md:text-3xl ${TITEL} leading-[1.04]`}>{probe.titel}</h3>
              <div className="mt-5 space-y-4 text-pretty text-lg leading-snug">
                {probe.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <a
                href={probe.studie.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center rounded-sm font-semibold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol"
              >
                {probe.studie.label}
              </a>
            </article>
            <div className="flex flex-col gap-3 sm:gap-4">
              <article className={`${KARTE} flex-1 bg-vrelo-petrol p-6 text-papier md:px-10 md:py-8`}>
                <h3 className={`${KICKER} text-honig`}>{probe.selbst.kicker}</h3>
                <p className="mt-3 text-pretty text-lg leading-snug">{probe.selbst.text}</p>
              </article>
              <figure className={`${KARTE} bg-tiefes-wasser`}>
                <figcaption className={`${KICKER} px-6 py-4 text-honig md:px-10`}>{probe.meme.kicker}</figcaption>
                <Image src={probe.meme.src} alt={probe.meme.alt} width={1200} height={670} sizes="(min-width: 1024px) 544px, 100vw" className="h-auto w-full" />
              </figure>
            </div>
          </div>
        </section>
      </div>
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Newsletter", path: "/newsletter" }])} />
    </div>
  );
}
