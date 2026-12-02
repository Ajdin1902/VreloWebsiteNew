// src/components/Prose.tsx
import type { ComponentProps } from "react";
import { BrandWord } from "@/components/BrandWord";
import { umbruch } from "@/lib/ratgeberSeite";

export const proseComponents = {
  BrandWord,
  h2: ({ children, ...p }: ComponentProps<"h2">) => (
    <h2 className="mt-12 text-balance break-words text-2xl font-extrabold leading-tight tracking-[-0.02em] text-tiefes-wasser md:text-3xl" {...p}>
      {typeof children === "string" ? umbruch(children) : children}
    </h2>
  ),
  h3: (p: ComponentProps<"h3">) => (
    <h3 className="mt-8 text-balance text-xl font-bold text-tiefes-wasser" {...p} />
  ),
  p: (p: ComponentProps<"p">) => (
    <p className="mt-5 text-lg leading-relaxed text-tinte/90" {...p} />
  ),
  a: (p: ComponentProps<"a">) => (
    <a className="text-vrelo-petrol underline underline-offset-2 hover:text-ember" {...p} />
  ),
  ul: (p: ComponentProps<"ul">) => (
    <ul className="mt-5 list-disc space-y-2 pl-5 text-lg text-tinte/90" {...p} />
  ),
  ol: (p: ComponentProps<"ol">) => (
    <ol className="mt-5 list-decimal space-y-2 pl-5 text-lg text-tinte/90" {...p} />
  ),
  li: (p: ComponentProps<"li">) => <li className="leading-relaxed" {...p} />,
  // Pull-quote as a card. The [&_p]: variants restyle the mapped inner <p>: they expect
  // MDX's direct <p> child of a blockquote.
  blockquote: (p: ComponentProps<"blockquote">) => (
    <blockquote
      className="my-10 rounded-[22px] bg-sonnenlicht p-6 md:p-8 [&_p]:mt-0 [&_p]:text-balance [&_p]:text-2xl [&_p]:font-bold [&_p]:leading-snug [&_p]:text-tiefes-wasser"
      {...p}
    />
  ),
};
