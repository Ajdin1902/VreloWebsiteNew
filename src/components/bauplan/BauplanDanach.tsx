import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import type { CheckSrc } from "@/lib/prozessCheckCta";

// What he sees under "Ist unterwegs", on the public pages only.
export function BauplanDanach({ copy, src }: { copy: { titel: string; text: string }; src: CheckSrc }) {
  return (
    <div className="mt-6 border-t border-tiefes-wasser/20 pt-6">
      <p className="text-xl font-bold">{copy.titel}</p>
      <p className="mt-1 text-pretty text-lg">{copy.text}</p>
      <div className="mt-4">
        <KontaktButton src={src} />
      </div>
    </div>
  );
}
