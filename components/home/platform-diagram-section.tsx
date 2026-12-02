"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { columns, flows, isLit } from "./platform-diagram-data";
import { PlatformDiagramSvg } from "./platform-diagram-svg";

// Time (ms) at which each column lights up: channels, platform, systems, outcomes
const STAGE_DELAYS = [400, 1100, 1800, 2500];

export function PlatformDiagramSection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [flowIndex, setFlowIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState(0);

  const flow = flows[flowIndex];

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
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Play the flow: light the columns in order, then hold
  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setStage(4);
      return;
    }
    setStage(0);
    const timers = STAGE_DELAYS.map((ms, i) =>
      setTimeout(() => setStage(i + 1), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [inView, reduceMotion, flowIndex, run]);

  const reveal = `motion-safe:transition-all motion-safe:duration-700 ${
    inView ? "translate-y-0 opacity-100" : "opacity-0 motion-safe:translate-y-4"
  }`;

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="relative scroll-mt-24 bg-foreground/[0.02] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
            <span className="h-px w-8 bg-foreground/30" />
            How it works
          </span>
          <h2
            className={`font-display text-4xl tracking-tight lg:text-6xl ${reveal}`}
          >
            From customer intent
            <br />
            <span className="text-muted-foreground">to business action.</span>
          </h2>
        </div>

        {/* Flow picker */}
        <div
          role="group"
          aria-label="Example flow"
          className="mb-6 flex flex-wrap gap-3"
        >
          {flows.map((f, i) => (
            <Button
              key={f.id}
              size="sm"
              variant={i === flowIndex ? "default" : "outline"}
              aria-pressed={i === flowIndex}
              onClick={() => {
                if (i === flowIndex) setRun((r) => r + 1);
                else setFlowIndex(i);
              }}
            >
              {f.name}
            </Button>
          ))}
        </div>

        <p
          aria-live="polite"
          className="mb-10 min-h-[3.5rem] max-w-2xl text-lg leading-relaxed text-muted-foreground lg:mb-12"
        >
          {flow.caption}
        </p>

        {/* Desktop: SVG diagram */}
        <PlatformDiagramSvg flow={flow} stage={stage} />

        {/* Mobile: stacked flow */}
        <div className="lg:hidden">
          {columns.map((col, ci) => (
            <div key={col.key}>
              {ci > 0 && (
                <div
                  aria-hidden
                  className="my-5 flex justify-center text-muted-foreground"
                >
                  <ArrowDown className="h-5 w-5" />
                </div>
              )}
              <p className="mb-3 font-mono text-xs text-muted-foreground">
                {`0${ci + 1} / ${col.title}`}
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {col.nodes.map((node) => {
                  const planned = "planned" in node && node.planned;
                  const lit = isLit(flow, stage, col.key, node.id);
                  return (
                    <li
                      key={node.id}
                      className={`rounded-xl border px-3 py-3 text-sm motion-safe:transition-colors motion-safe:duration-500 ${
                        lit
                          ? "border-foreground bg-foreground/[0.06]"
                          : planned
                            ? "border-dashed border-foreground/25 text-muted-foreground"
                            : "border-foreground/15 text-muted-foreground"
                      }`}
                    >
                      {node.label}
                      {planned && (
                        <span className="mt-1 block font-mono text-[11px]">
                          Planned
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 font-mono text-xs text-muted-foreground">
          Conceptual diagram with illustrative flows. Dashed items are planned
          capabilities. Select the active flow again to replay it.
        </p>
      </div>
    </section>
  );
}
