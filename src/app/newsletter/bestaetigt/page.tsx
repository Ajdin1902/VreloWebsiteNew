// src/app/newsletter/bestaetigt/page.tsx
import type { Metadata } from "next";
import { ConfirmResult } from "@/components/newsletter/ConfirmResult";
import { confirmSubscription } from "@/app/newsletter/confirm";

export const metadata: Metadata = {
  title: "Newsletter bestätigen",
  description: "Bestätigung deiner Newsletter-Anmeldung.",
  robots: { index: false },
};

export default async function NewsletterConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const result = token ? await confirmSubscription(token) : { status: "invalid" as const };
  return (
    <div className="bg-papier">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-24 md:pt-16">
        <ConfirmResult status={result.status} />
      </div>
    </div>
  );
}
