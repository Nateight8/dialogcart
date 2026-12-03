// TODO: set once the registered office address is confirmed
const REGISTERED_OFFICE: string | null = null;

// TODO: point at the privacy policy once it exists
const PRIVACY_URL = "#";

const EMAIL = "hello@dialogcart.com";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

const footerLinks = [
  { name: "Platform", href: "#platform" },
  { name: "Solutions", href: "#solutions" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export async function Footer() {
  const copyrightYear = await getCopyrightYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-24">
          {/* Brand */}
          <div>
            <a
              href="#"
              aria-label="DialogCart home"
              className="font-display text-4xl tracking-tight"
            >
              DialogCart
            </a>
            <p className="mt-4 max-w-sm font-mono text-sm text-background/50">
              Conversational AI &amp; Intelligent Automation
            </p>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-xs text-background/40">
              Navigate
            </p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-background/70 transition-colors hover:text-background"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="mb-4 font-mono text-xs text-background/40">
              Contact
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="text-background/70 transition-colors hover:text-background"
            >
              {EMAIL}
            </a>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-16 flex flex-col gap-4 border-t border-background/10 pt-8 text-xs text-background/50 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {copyrightYear} DialogCart Limited. Registered
              in England and Wales.
            </p>
            <p>Company registration number: 16577142.</p>
            {REGISTERED_OFFICE && <p>Registered office: {REGISTERED_OFFICE}</p>}
          </div>
          <a
            href={PRIVACY_URL}
            className="transition-colors hover:text-background"
          >
            Privacy policy
          </a>
        </div>
      </div>
    </footer>
  );
}
