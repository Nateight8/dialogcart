"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCheck, Lock, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';

// Try each by changing SHADOW below.
const SHADOWS = {
  // Gentle, even lift
  soft: "0 2px 4px rgb(0 0 0 / 0.04), 0 12px 24px rgb(0 0 0 / 0.08), 0 32px 64px rgb(0 0 0 / 0.12)",
  // Hairline ring, stacked depth, long soft drop, light top edge
  layered:
    "0 0 0 1px rgb(0 0 0 / 0.06), 0 4px 8px rgb(0 0 0 / 0.04), 0 16px 32px rgb(0 0 0 / 0.08), 0 48px 96px -16px rgb(0 0 0 / 0.28), inset 0 1px 0 rgb(255 255 255 / 0.5)",
  // Phone looks like it hovers above the page
  floating:
    "0 0 0 1px rgb(0 0 0 / 0.05), 0 70px 70px -40px rgb(0 0 0 / 0.4), 0 30px 40px -20px rgb(0 0 0 / 0.2)",
  // Soft messaging-green halo
  glow: "0 0 0 1px rgb(0 0 0 / 0.06), 0 24px 48px rgb(0 0 0 / 0.1), 0 40px 120px -10px rgb(0 168 132 / 0.35)",
} as const;

const SHADOW = SHADOWS.layered;

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Item = {
  from: "customer" | "business";
  text: string;
  time: string;
  card?: "summary" | "confirmation";
  /** ms to wait after the previous message */
  pause: number;
  /** ms the typing indicator shows before a business message */
  typing?: number;
};

const items: Item[] = [
  {
    from: "customer",
    text: "Full service and MOT for my 2019 BMW 320d. Friday afternoon?",
    time: "10:02",
    pause: 700,
  },
  {
    from: "business",
    text: "Certainly. Full service and MOT is £245. Friday slots: 1pm, 2:30pm and 4pm.",
    time: "10:02",
    pause: 500,
    typing: 800,
  },
  {
    from: "customer",
    text: "Actually, Monday instead. I'll need a courtesy car.",
    time: "10:03",
    pause: 1300,
  },
  {
    from: "business",
    text: "Monday 1:30pm is available with a courtesy car. Here's your booking summary:",
    time: "10:03",
    card: "summary",
    pause: 500,
    typing: 1000,
  },
  {
    from: "business",
    text: "Payment successful. Your appointment is confirmed.",
    time: "10:04",
    card: "confirmation",
    pause: 1800,
    typing: 900,
  },
];

const CONFIRMATION_INDEX = items.findIndex((i) => i.card === "confirmation");

/** Fades a message in, but only for messages that mount after playback starts. */
function Appear({
  animate,
  className,
  children,
}: {
  animate: boolean;
  className: string;
  children: ReactNode;
}) {
  const [on, setOn] = useState(!animate);

  useEffect(() => {
    if (!animate) return;
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  return (
    <div
      className={`motion-safe:transition-all motion-safe:duration-300 ${
        on ? "translate-y-0 opacity-100" : "opacity-0 motion-safe:translate-y-2"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SummaryCard({ paid }: { paid: boolean }) {
  return (
    <div className="mt-2 rounded-md border border-neutral-200 bg-neutral-50 p-2 text-xs">
      {[
        ["Full service", "£200"],
        ["MOT", "£45"],
        ["Courtesy car", "Free"],
        ["Monday", "1:30pm"],
      ].map(([label, value]) => (
        <div key={label} className="flex justify-between py-0.5">
          <span>{label}</span>
          <span>{value}</span>
        </div>
      ))}
      <div className="mt-1 flex justify-between border-t border-neutral-200 pt-1.5 font-semibold">
        <span>Total</span>
        <span>£245</span>
      </div>
      <div
        className={`mt-2 flex items-center justify-center gap-1.5 rounded-md py-2 font-medium motion-safe:transition-colors motion-safe:duration-300 ${
          paid ? "bg-emerald-100 text-emerald-700" : "bg-sky-50 text-sky-700"
        }`}
      >
        {paid ? (
          <>
            <CheckCheck className="h-3.5 w-3.5" /> Paid
          </>
        ) : (
          <>
            <Lock className="h-3.5 w-3.5" /> Pay £245 securely
          </>
        )}
      </div>
    </div>
  );
}

function ConfirmationCard() {
  return (
    <div className="mt-2 rounded-md border border-neutral-200 bg-neutral-50 p-2 text-xs">
      <div className="flex justify-between py-0.5">
        <span>Booking reference</span>
        <span className="font-mono">AC-28491</span>
      </div>
      <div className="flex justify-between py-0.5">
        <span>Payment status</span>
        <span className="font-medium text-emerald-600">Paid</span>
      </div>
      <div className="mt-1 border-t border-neutral-200 pt-1.5 font-medium text-sky-700">
        View receipt
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-lg rounded-tl-none bg-white px-3 py-3 shadow-sm">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-1.5 w-1.5 rounded-full bg-neutral-400 motion-safe:animate-bounce"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  );
}

export function HeroVisual() {
  const [visible, setVisible] = useState(items.length); // full conversation until we know motion is OK
  const [typing, setTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [run, setRun] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Decide before first paint: reduced motion keeps the full conversation, otherwise start playback.
  useIsoLayoutEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setReduceMotion(reduce);
    if (!reduce) {
      setVisible(0);
      setStarted(true);
    }
  }, []);

  // Playback
  useEffect(() => {
    if (!started) return;
    setVisible(0);
    setTyping(false);

    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 0;
    items.forEach((item, i) => {
      t += item.pause;
      if (item.typing) {
        timers.push(setTimeout(() => setTyping(true), t));
        t += item.typing;
      }
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setVisible(i + 1);
        }, t),
      );
    });

    return () => timers.forEach(clearTimeout);
  }, [started, run]);

  // Keep the newest message in view
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [visible, typing, reduceMotion]);

  const finished = visible === items.length;
  const paid = visible > CONFIRMATION_INDEX;

  return (
    <figure className="mx-auto w-full max-w-sm">
      <p className="sr-only">
        Example conversation: a customer asks a garage for a full service and
        MOT, changes the day, receives a booking summary, pays and gets a
        confirmation with a booking reference.
      </p>

      <div
        aria-hidden
        className="flex h-[560px] flex-col overflow-hidden rounded-[2rem] border border-foreground/10 bg-[#efeae2] lg:h-[640px]"
        style={{ fontFamily: SYSTEM_FONT, boxShadow: SHADOW }}
      >
        {/* Business header */}
        <div className="flex shrink-0 items-center gap-3 bg-[#f0f2f5] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-background">
            EG
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-neutral-900">
              Example Garage
            </p>
            <p className="text-xs text-neutral-500">
              {typing ? "typing…" : "Business account"}
            </p>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-2 overflow-y-auto p-4 text-[13px] leading-snug text-neutral-900 [scrollbar-width:none]"
        >
          {items.slice(0, visible).map((item, i) => {
            const mine = item.from === "customer";
            return (
              <Appear
                key={i}
                animate={started}
                className={`max-w-[85%] rounded-lg px-3 py-2 shadow-sm ${
                  mine
                    ? "ml-auto rounded-tr-none bg-[#d9fdd3]"
                    : "rounded-tl-none bg-white"
                }`}
              >
                <p>{item.text}</p>
                {item.card === "summary" && <SummaryCard paid={paid} />}
                {item.card === "confirmation" && <ConfirmationCard />}
                <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-neutral-500">
                  {item.time}
                  {mine && <CheckCheck className="h-3 w-3 text-sky-500" />}
                </span>
              </Appear>
            );
          })}
          {typing && <TypingBubble />}
        </div>

        {/* Fake input bar */}
        <div className="shrink-0 bg-[#f0f2f5] px-3 py-2.5">
          <div className="rounded-full bg-white px-4 py-2 text-xs text-neutral-400">
            Message
          </div>
        </div>
      </div>

      <figcaption className="mt-6 flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">
          Illustrative demo. Scripted, not a live transaction.
        </span>
        <Button
          variant="ghost"
          size="xs"
          onClick={() => setRun((r) => r + 1)}
          className={finished && !reduceMotion ? "" : "invisible"}
        >
          <RotateCcw data-icon="inline-start" />
          Replay
        </Button>
      </figcaption>
    </figure>
  );
}
