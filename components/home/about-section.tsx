"use client";

import { useEffect, useRef, useState } from "react";

function BridgeVisual() {
  return (
    <svg
      viewBox="0 0 480 150"
      className="h-auto w-full max-w-lg text-foreground"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="A bridge connecting natural-language conversations to business systems"
    >
      {/* Natural language */}
      <rect x="16" y="38" width="88" height="56" rx="12" />
      <path d="M36 94v14l16-14" />
      <line x1="32" y1="56" x2="88" y2="56" opacity={0.4} />
      <line x1="32" y1="68" x2="76" y2="68" opacity={0.4} />
      <line x1="32" y1="80" x2="84" y2="80" opacity={0.4} />

      {/* Business systems */}
      <rect x="376" y="20" width="88" height="28" rx="6" />
      <rect x="376" y="54" width="88" height="28" rx="6" />
      <rect x="376" y="88" width="88" height="28" rx="6" />

      {/* The gap, and the bridge across it */}
      <path d="M104 116H376" strokeDasharray="4 6" opacity={0.25} />
      <path d="M104 66C180 -6 300 -6 376 68" />

      <text
        x="60"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        stroke="none"
        className="font-mono"
        opacity={0.6}
      >
        Natural language
      </text>
      <text
        x="420"
        y="140"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        stroke="none"
        className="font-mono"
        opacity={0.6}
      >
        Business systems
      </text>
    </svg>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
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
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reveal = `motion-safe:transition-all motion-safe:duration-700 ${
    inView ? "translate-y-0 opacity-100" : "opacity-0 motion-safe:translate-y-6"
  }`;

  return (
    <section
      id="about"
      ref={ref}
      className="relative scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          About
        </span>

        <h2
          className={`mb-16 max-w-5xl font-display text-4xl leading-[1.05] tracking-tight lg:mb-24 lg:text-7xl ${reveal}`}
        >
          Making business services more accessible
          <br />
          <span className="text-muted-foreground">
            through intelligent conversations.
          </span>
        </h2>

        <div
          className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-24 ${reveal}`}
        >
          <div className="space-y-6">
            <p className="max-w-xl text-xl leading-relaxed text-muted-foreground">
              DialogCart is a technology company building conversational AI and
              workflow automation.
            </p>
            <p className="max-w-xl text-xl leading-relaxed">
              Our vision is to bridge the gap between natural-language customer
              interactions and the systems that execute business transactions.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <BridgeVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
