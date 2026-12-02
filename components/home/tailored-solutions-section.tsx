"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "Understand your requirements",
    description:
      "We map your customer journeys, workflows and the outcomes you need.",
  },
  {
    title: "Configure and adapt the platform",
    description:
      "The existing DialogCart platform is adapted to your services, rules and tone.",
  },
  {
    title: "Integrate with your systems",
    description:
      "We connect booking, payment, CRM and other business systems you already use.",
  },
  {
    title: "Deploy the solution",
    description:
      "The solution goes live on the channels your customers already use.",
  },
  {
    title: "Monitor and improve",
    description:
      "We review how conversations perform and keep refining the experience.",
  },
];

export function TailoredSolutionsSection() {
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
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reveal = `motion-safe:transition-all motion-safe:duration-700 ${
    inView ? "translate-y-0 opacity-100" : "opacity-0 motion-safe:translate-y-4"
  }`;

  return (
    <section
      id="approach"
      ref={ref}
      className="relative scroll-mt-24 bg-foreground py-24 text-background lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-background/50">
            <span className="h-px w-8 bg-background/30" />
            Our approach
          </span>
          <h2
            className={`font-display text-4xl tracking-tight lg:text-6xl ${reveal}`}
          >
            Your business. Our technology.
            <br />
            <span className="text-background/50">
              A solution built around your needs.
            </span>
          </h2>
          <p
            className={`mt-8 max-w-2xl text-lg leading-relaxed text-background/60 ${reveal}`}
          >
            We combine our conversational intelligence platform with tailored
            implementation and systems integration to help businesses automate
            customer interactions and operational workflows.
          </p>
          <div className={`mt-8 ${reveal}`}>
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
              nativeButton={false}
              render={<a href="#contact" />}
            >
              Start a conversation
            </Button>
          </div>
        </div>

        {/* Timeline: horizontal on desktop, vertical on mobile */}
        <ol className="grid lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={`flex gap-6 lg:block ${reveal}`}
              style={{ transitionDelay: inView ? `${index * 100}ms` : "0ms" }}
            >
              {/* Node + connecting line */}
              <div className="flex flex-col items-center lg:w-full lg:flex-row">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-background/30 font-mono text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="my-2 w-px flex-1 bg-background/15 lg:my-0 lg:ml-4 lg:h-px lg:w-auto"
                  />
                )}
              </div>

              {/* Copy */}
              <div className="pb-12 lg:mt-8 lg:pb-0 lg:pr-4">
                <h3 className="mb-3 font-display text-2xl leading-tight">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-background/60">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
