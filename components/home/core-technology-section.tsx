"use client";

import { useEffect, useRef, useState } from "react";
import {
  CapabilityVisual,
  type CapabilityVisualType,
} from "./core-technology-visuals";

type Capability = {
  number: string;
  title: string;
  description: string;
  visual: CapabilityVisualType;
  note?: string;
};

const capabilities: Capability[] = [
  {
    number: "01",
    title: "Conversational intelligence",
    description:
      "Understands natural-language requests, extracts the details that matter and interprets what the customer wants.",
    visual: "conversational",
  },
  {
    number: "02",
    title: "Contextual understanding",
    description:
      "Keeps context across the conversation. Customers can correct themselves or change their mind without starting over.",
    visual: "context",
  },
  {
    number: "03",
    title: "Knowledge retrieval",
    description:
      "Retrieves the right business information to answer questions accurately and in context.",
    visual: "knowledge",
  },
  {
    number: "04",
    title: "Workflow orchestration",
    description:
      "Runs multi-step processes, from bookings and customer qualification to service requests and transactions.",
    visual: "workflow",
  },
  {
    number: "05",
    title: "Systems integration",
    description:
      "Connects conversations to third-party APIs, CRM systems, payment providers and the business applications you already use.",
    visual: "integration",
  },
  {
    number: "06",
    title: "Transaction management",
    description:
      "Supports bookings, payments and confirmations, including changes after the transaction is complete.",
    visual: "transaction",
  },
  {
    number: "07",
    title: "Multichannel experiences",
    description: "Delivers conversations across messaging and web interfaces.",
    visual: "multichannel",
    note: "Voice: planned capability",
  },
];

function useInView<T extends HTMLElement>(threshold: number) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function CapabilityRow({ capability }: { capability: Capability }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      className={`group relative motion-safe:transition-all motion-safe:duration-700 ${
        inView
          ? "translate-y-0 opacity-100"
          : "opacity-0 motion-safe:translate-y-12"
      }`}
    >
      <div className="flex flex-col gap-8 border-b border-foreground/10 py-12 lg:flex-row lg:gap-16 lg:py-20">
        <div className="shrink-0">
          <span className="font-mono text-sm text-muted-foreground">
            {capability.number}
          </span>
        </div>

        <div className="grid flex-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-display text-3xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-2 lg:text-4xl">
              {capability.title}
            </h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {capability.description}
            </p>
            {capability.note && (
              <p className="mt-4 inline-flex rounded-full border border-foreground/15 px-3 py-1 font-mono text-xs text-muted-foreground">
                {capability.note}
              </p>
            )}
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="h-40 w-48 text-foreground">
              <CapabilityVisual type={capability.visual} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CoreTechnologySection() {
  const { ref, inView } = useInView<HTMLElement>(0.1);

  return (
    <section
      id="platform"
      ref={ref}
      className="relative scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
            <span className="h-px w-8 bg-foreground/30" />
            Platform
          </span>
          <h2
            className={`font-display text-4xl tracking-tight motion-safe:transition-all motion-safe:duration-700 lg:text-6xl ${
              inView
                ? "translate-y-0 opacity-100"
                : "opacity-0 motion-safe:translate-y-4"
            }`}
          >
            One intelligent platform.
            <br />
            <span className="text-muted-foreground">
              Built to adapt to your business.
            </span>
          </h2>
        </div>

        <div>
          {capabilities.map((capability) => (
            <CapabilityRow key={capability.number} capability={capability} />
          ))}
        </div>
      </div>
    </section>
  );
}
