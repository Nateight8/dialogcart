"use client";

import { useEffect, useRef, useState } from "react";

type Status = "available" | "illustrative" | "planned";

// CTO: set each industry's `status` here. Nothing else needs to change.
const industries: { name: string; description: string; status: Status }[] = [
  {
    name: "Automotive",
    description:
      "Service bookings, MOT appointments, quotations, customer enquiries and payments.",
    status: "illustrative",
  },
  {
    name: "Healthcare",
    description:
      "Dental and other appointment scheduling, specialist discovery, administrative patient enquiries and payments.",
    status: "illustrative",
  },
  {
    name: "Financial services",
    description:
      "Conversational customer onboarding, financial product discovery, eligibility workflows and application facilitation.",
    status: "planned",
  },
  {
    name: "Travel and hospitality",
    description:
      "Travel discovery, reservations, customer enquiries and booking management.",
    status: "planned",
  },
  {
    name: "Retail and commerce",
    description:
      "Product discovery, order management, payments and customer support.",
    status: "planned",
  },
  {
    name: "Enterprise automation",
    description:
      "Custom conversational workflows integrated with existing business systems.",
    status: "planned",
  },
];

const statusConfig: Record<
  Status,
  { label: string; meaning: string; tag: string; dot: string }
> = {
  available: {
    label: "Available",
    meaning: "operational now",
    tag: "border-foreground bg-foreground text-background",
    dot: "bg-background",
  },
  illustrative: {
    label: "Illustrative",
    meaning: "shown in scripted demos, not a live offering",
    tag: "border-foreground/30 text-foreground",
    dot: "bg-foreground/60",
  },
  planned: {
    label: "Planned",
    meaning: "a future application of the platform",
    tag: "border-dashed border-foreground/30 text-muted-foreground",
    dot: "border border-foreground/40",
  },
};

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

function IndustryRow({ industry }: { industry: (typeof industries)[number] }) {
  const { ref, inView } = useInView<HTMLLIElement>(0.3);
  const s = statusConfig[industry.status];

  return (
    <li
      ref={ref}
      className={`group border-t border-foreground/10 py-8 last:border-b motion-safe:transition-all motion-safe:duration-700 lg:py-10 ${
        inView
          ? "translate-y-0 opacity-100"
          : "opacity-0 motion-safe:translate-y-8"
      }`}
    >
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr_auto] lg:items-center lg:gap-12">
        <h3 className="font-display text-4xl tracking-tight motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-2 lg:text-5xl">
          {industry.name}
        </h3>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          {industry.description}
        </p>
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${s.tag}`}
        >
          <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      </div>
    </li>
  );
}

export function IndustriesSection() {
  const { ref, inView } = useInView<HTMLElement>(0.1);
  const usedStatuses = Array.from(new Set(industries.map((i) => i.status)));

  return (
    <section
      id="solutions"
      ref={ref}
      className="relative scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
            <span className="h-px w-8 bg-foreground/30" />
            Solutions
          </span>
          <h2
            className={`font-display text-4xl tracking-tight motion-safe:transition-all motion-safe:duration-700 lg:text-6xl ${
              inView
                ? "translate-y-0 opacity-100"
                : "opacity-0 motion-safe:translate-y-4"
            }`}
          >
            One platform.
            <br />
            <span className="text-muted-foreground">Many industries.</span>
          </h2>
        </div>

        <ul>
          {industries.map((industry) => (
            <IndustryRow key={industry.name} industry={industry} />
          ))}
        </ul>

        {/* Legend: only statuses currently in use */}
        <dl className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-8">
          {usedStatuses.map((status) => (
            <div key={status} className="flex gap-2">
              <dt className="font-mono text-foreground">
                {statusConfig[status].label}:
              </dt>
              <dd>{statusConfig[status].meaning}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
