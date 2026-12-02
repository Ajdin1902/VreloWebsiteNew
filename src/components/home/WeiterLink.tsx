import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { SrcLink } from "@/components/vorlagen/SrcLink";

const stil =
  "inline-flex min-h-11 items-center rounded-sm font-semibold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol";

// A text link to the next page that keeps the visitor's ?src=. The fallback puts
// the plain link into the static HTML, so search engines see it too.
export function WeiterLink({ href, className = stil, children }: { href: string; /** Instead of the text link's look. */ className?: string; children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <Link href={href} className={className}>
          {children}
        </Link>
      }
    >
      <SrcLink href={href} className={className}>
        {children}
      </SrcLink>
    </Suspense>
  );
}
