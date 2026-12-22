import { wartungTiers, wartungZeilen, type WartungTier } from "@/lib/wartung";

// The three Wartung tiers side by side (three since 2026-12-22, without
// prices for now, Ajdin 2026-12-22). A real table from lg up (the
// columns are too tight on a tablet); below lg the same content stacks as one card
// per tier, so the page never scrolls sideways. No tier is marked as the suggested
// one (Ajdin 2026-11-12). A cell with several
// lines renders as bullets, a single line as plain text.
// Ergebnis closes the table as a dark band.
const details = wartungZeilen.filter((z) => z.id !== "ergebnis");
const ergebnisLabel = wartungZeilen.find((z) => z.id === "ergebnis")!.label;
const letzte = (i: number) => i === wartungTiers.length - 1;

function Zelle({ items }: { items: string[] }) {
  if (items.length === 1) return <>{items[0]}</>;
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-4 marker:text-vrelo-petrol">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Ergebnis({ t }: { t: WartungTier }) {
  const [kurz, ...rest] = t.zeilen.ergebnis;
  return (
    <>
      <p className="font-serif text-xl italic leading-snug text-honig">{kurz}</p>
      {rest.map((s) => (
        <p key={s} className="mt-2 text-pretty text-gletscher">
          {s}
        </p>
      ))}
      {t.grenze ? <span className="mt-2 block text-sm font-semibold text-honig">{t.grenze}</span> : null}
    </>
  );
}

function Kopf({ t }: { t: WartungTier }) {
  return (
    <>
      <span className="block text-2xl font-semibold text-tiefes-wasser">{t.name}</span>
      <span className="mt-1 block text-pretty font-serif text-lg italic leading-snug text-ember">{t.motto}</span>
    </>
  );
}

const bandLabel = "text-sm font-semibold uppercase tracking-wide text-honig";

export function WartungTabelle() {
  return (
    <>
      <div className="mt-6 hidden lg:block">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              <td className="w-[16%]" />
              {wartungTiers.map((t) => (
                <th
                  key={t.id}
                  scope="col"
                  className="p-5 align-top font-normal"
                >
                  <Kopf t={t} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {details.map((z) => (
              <tr key={z.id}>
                <th scope="row" className="border-t border-faden py-4 pr-4 align-top text-sm font-semibold text-tiefes-wasser">
                  {z.label}
                </th>
                {wartungTiers.map((t) => (
                  <td
                    key={t.id}
                    className="border-t border-faden px-5 py-4 align-top text-pretty text-tinte"
                  >
                    <Zelle items={t.zeilen[z.id]} />
                  </td>
                ))}
              </tr>
            ))}
            <tr data-ergebnis>
              <th scope="row" className={`rounded-l-2xl bg-tiefes-wasser py-6 pl-5 pr-4 align-top ${bandLabel}`}>
                {ergebnisLabel}
              </th>
              {wartungTiers.map((t, i) => (
                <td
                  key={t.id}
                  className={`bg-tiefes-wasser px-5 py-6 align-top ${letzte(i) ? "rounded-r-2xl" : ""}`}
                >
                  <Ergebnis t={t} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col gap-6 lg:hidden">
        {wartungTiers.map((t) => (
          <article
            key={t.id}
            data-wartung-karte
            className="card-depth rounded-2xl border border-faden bg-papier p-6"
          >
            <h3>
              <Kopf t={t} />
            </h3>
            <dl className="mt-6 flex flex-col gap-4">
              {details.map((z) => (
                <div key={z.id}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-stumm">{z.label}</dt>
                  <dd className="mt-1 text-pretty text-tinte">
                    <Zelle items={t.zeilen[z.id]} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-xl bg-tiefes-wasser p-5">
              <div data-ergebnis>
                <p className={bandLabel}>{ergebnisLabel}</p>
                <div className="mt-2">
                  <Ergebnis t={t} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
