import { CheckCheck } from "lucide-react";

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';

export function HeroVisual() {
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div
        className="overflow-hidden rounded-3xl border border-foreground/10 bg-[#efeae2] shadow-xl"
        style={{ fontFamily: SYSTEM_FONT }}
      >
        {/* Business header */}
        <div className="flex items-center gap-3 bg-[#f0f2f5] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
            D
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-neutral-900">
              Example Garage
            </p>
            <p className="text-xs text-neutral-500">Business account</p>
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-2 p-4 text-[13px] leading-snug text-neutral-900">
          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm">
            Full service and MOT for my 2019 BMW 320d. Friday afternoon?
            <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-neutral-500">
              10:02 <CheckCheck className="h-3 w-3 text-sky-500" />
            </span>
          </div>

          <div className="max-w-[85%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">
            Certainly. Full service and MOT is £245. Friday slots: 1pm, 2:30pm
            and 4pm.
            <span className="mt-1 block text-right text-[10px] text-neutral-500">
              10:02
            </span>
          </div>

          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm">
            Actually, Monday instead. I&apos;ll need a courtesy car.
            <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-neutral-500">
              10:03 <CheckCheck className="h-3 w-3 text-sky-500" />
            </span>
          </div>

          <div className="max-w-[85%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">
            <p>
              Monday 1:30pm is available with a courtesy car. Booking summary:
            </p>
            <div className="mt-2 rounded-md border border-neutral-200 bg-neutral-50 p-2 text-xs">
              <div className="flex justify-between">
                <span>Service + MOT</span>
                <span>£245</span>
              </div>
              <div className="mt-1 flex justify-between font-mono text-[11px] text-neutral-500">
                <span>Ref AC-28491</span>
                <span className="text-emerald-600">Paid</span>
              </div>
            </div>
            <span className="mt-1 block text-right text-[10px] text-neutral-500">
              10:03
            </span>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center font-mono text-xs text-muted-foreground">
        Illustrative demo. Scripted, not a live transaction.
      </figcaption>
    </figure>
  );
}
