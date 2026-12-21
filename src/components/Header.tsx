"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navEntries, isMenu } from "@/lib/nav";
import { BrandLockup } from "@/components/BrandLockup";
import { MobileNav } from "@/components/MobileNav";
import { NavMenu } from "@/components/NavMenu";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { CHECK_SRC } from "@/lib/prozessCheckCta";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-faden bg-papier/90 backdrop-blur">
      <nav
        aria-label="Hauptnavigation"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <Link
          href="/"
          aria-label="Vrelo - Startseite"
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-papier focus-visible:ring-vrelo-petrol"
        >
          <BrandLockup variant="navy" />
        </Link>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navEntries.map((l) => {
            if (isMenu(l)) {
              return (
                <li key={l.id}>
                  <NavMenu menu={l} pathname={pathname} />
                </li>
              );
            }
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm text-sm transition-colors hover:text-vrelo-petrol focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-papier focus-visible:ring-vrelo-petrol ${
                    active ? "font-semibold text-vrelo-petrol" : "text-tinte"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <KontaktButton src={CHECK_SRC.header} />
        </div>

        {/* Below lg (six entries do not fit a tablet): keep conversion one tap away — a compact CTA beside the burger
            (the full-label CTA above is desktop-only, the drawer costs two taps).
            Books the Erstgespräch since 2026-12-02; the Vorlagen sit in Gut zu wissen. */}
        <div className="flex items-center gap-2 lg:hidden">
          <KontaktButton src={CHECK_SRC.header} size="compact" />
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
