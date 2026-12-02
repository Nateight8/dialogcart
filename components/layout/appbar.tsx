"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const SIGN_IN_URL = "#"; // TODO: point at the app once it exists

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Platform", href: "#platform" },
  { name: "Solutions", href: "#solutions" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const MOBILE_MENU_ID = "mobile-menu";

export function Appbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Scroll state
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + Escape to close while the menu is open
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed z-50 motion-safe:transition-all motion-safe:duration-500 ${
        isScrolled ? "left-4 right-4 top-4" : "left-0 right-0 top-0"
      }`}
    >
      <nav
        aria-label="Main"
        className={`relative z-50 mx-auto motion-safe:transition-all motion-safe:duration-500 ${
          isScrolled || isOpen
            ? "max-w-[1200px] rounded-2xl border border-foreground/10 bg-background/80 shadow-lg backdrop-blur-xl"
            : "max-w-[1400px] bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between px-6 motion-safe:transition-all motion-safe:duration-500 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Wordmark */}
          <a
            href="#"
            aria-label="DialogCart home"
            className="font-display tracking-tight motion-safe:transition-all motion-safe:duration-500"
          >
            <span className={isScrolled ? "text-xl" : "text-2xl"}>
              DialogCart
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative text-sm text-foreground/70 transition-colors duration-300 hover:text-foreground"
              >
                {link.name}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 bg-foreground motion-safe:transition-all motion-safe:duration-300 group-hover:w-full"
                />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              size={isScrolled ? "sm" : "default"}
              nativeButton={false}
              render={<a href={SIGN_IN_URL} />}
            >
              Sign in
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-full p-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: full-screen overlay */}
      <div
        id={MOBILE_MENU_ID}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-background motion-safe:transition-opacity motion-safe:duration-500 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-8 pb-8 pt-28">
          <div className="flex flex-1 flex-col justify-center gap-6">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={() => setIsOpen(false)}
                className={`font-display text-5xl text-foreground/60 hover:text-foreground motion-safe:transition-all motion-safe:duration-500 ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "opacity-0 motion-safe:translate-y-4"
                }`}
                style={{ transitionDelay: isOpen ? `${i * 60}ms` : "0ms" }}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="border-t border-foreground/10 pt-8">
            <Button
              size="xl"
              className="w-full"
              tabIndex={isOpen ? 0 : -1}
              nativeButton={false}
              render={<a href={SIGN_IN_URL} onClick={() => setIsOpen(false)} />}
            >
              Sign in
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
