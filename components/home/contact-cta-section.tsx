import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "hello@dialogcart.com";

const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const enquiries = [
  {
    title: "Business and partnership enquiries",
    description: "Commercial, technology and partnership conversations.",
    cta: "Email about partnerships",
    href: mailto("Partnership enquiry"),
  },
  {
    title: "Tailored implementation enquiries",
    description: "Adapting the platform to your business and systems.",
    cta: "Email about implementation",
    href: mailto("Implementation enquiry"),
  },
];

export function ContactCtaSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          Contact
        </span>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: headline and primary action */}
          <div>
            <h2 className="mb-8 font-display text-5xl leading-none tracking-tight lg:text-8xl">
              Let&apos;s talk.
            </h2>
            <p className="mb-10 max-w-md text-xl leading-relaxed text-muted-foreground">
              Tell us what your business needs.
            </p>
            <Button
              size="xl"
              nativeButton={false}
              render={<a href={`mailto:${EMAIL}`} />}
            >
              Email us
              <ArrowUpRight data-icon="inline-end" />
            </Button>
            <p className="mt-6 font-mono text-sm text-muted-foreground">
              {EMAIL}
            </p>
          </div>

          {/* Right: enquiry types and company information */}
          <div>
            <ul>
              {enquiries.map((enquiry) => (
                <li
                  key={enquiry.title}
                  className="border-t border-foreground/10 py-8 last:border-b"
                >
                  <h3 className="mb-2 font-display text-2xl lg:text-3xl">
                    {enquiry.title}
                  </h3>
                  <p className="mb-4 text-muted-foreground">
                    {enquiry.description}
                  </p>
                  <a
                    href={enquiry.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    {enquiry.cta}
                    <ArrowUpRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>

            <dl className="mt-8 space-y-1 font-mono text-xs text-muted-foreground">
              <div>DialogCart Limited</div>
              <div>Registered in England and Wales</div>
              <div>Company number 16577142</div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
