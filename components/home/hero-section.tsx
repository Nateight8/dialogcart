"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const reveal = (delay: string, distance: string) =>
    `motion-safe:transition-all motion-safe:duration-700 ${delay} ${
      isVisible
        ? "opacity-100 translate-y-0"
        : `opacity-0 motion-safe:${distance}`
    }`;

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      {/* Subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, currentColor 10%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, currentColor 10%, transparent) 1px, transparent 1px)",
          backgroundSize: "8.333% 12.5%",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-16 px-6 py-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-12 lg:py-40">
        <div>
          {/* Eyebrow */}
          <div className={`mb-8 ${reveal("", "translate-y-4")}`}>
            <span className="inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
              <span className="h-px w-8 bg-foreground/30" />
              Conversational AI &amp; Intelligent Automation
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`mb-10 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-tight motion-safe:duration-1000 ${reveal(
              "delay-100",
              "translate-y-8",
            )}`}
          >
            Transform conversations into{" "}
            <span className="italic">business outcomes.</span>
          </h1>

          {/* Supporting text */}
          <p
            className={`mb-10 max-w-xl text-xl leading-relaxed text-muted-foreground lg:text-2xl ${reveal(
              "delay-200",
              "translate-y-4",
            )}`}
          >
            Intelligent conversational technology that understands customer
            needs, automates complex workflows and connects conversations to
            real-world services.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col items-start gap-4 sm:flex-row ${reveal(
              "delay-300",
              "translate-y-4",
            )}`}
          >
            <Button
              size="xl"
              nativeButton={false}
              render={<Link href="/platform" />}
            >
              Talk to us
              <ArrowRight data-icon="inline-end" />
            </Button>

            <Button
              size="xl"
              variant="outline"
              nativeButton={false}
              render={<Link href="/contact" />}
            >
              How it works
            </Button>
          </div>
        </div>

        <div className={reveal("delay-500", "translate-y-6")}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
