import Image from "next/image";
import { HOME } from "@/lib/home";
import { portraits } from "@/lib/portraits";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "./WeiterLink";

// A real person before the steps say „ich“: the one real photo on a page of generated pictures.
export function Ich() {
  const { heading, text, link } = HOME.ich;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div data-karte className={`${KARTE} grid bg-sonnenlicht md:grid-cols-[18rem_1fr]`}>
          <Image
            src={portraits.stehend.src}
            alt={portraits.stehend.alt}
            width={800}
            height={1000}
            sizes="(min-width: 768px) 288px, 100vw"
            className="h-72 w-full object-cover object-top md:h-full"
          />
          <div className="p-7 md:p-10">
            <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-pretty text-lg">
              {text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <p className="mt-6">
              <WeiterLink href="/ueber-mich">{link}</WeiterLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
