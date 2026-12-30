"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { code: "01", label: "Features", href: "#benefits" },
  { code: "02", label: "Pricing", href: "#pricing" },
  { code: "03", label: "Contact", href: "https://ordexe.app/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock background scroll & close on Escape while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <div className="sticky top-0 z-50">
      {/* Framed 1280px Header */}
      <header className="relative z-20 page-stripes border-b-[0.5px] border-border sm:px-6 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background flex h-[68px] items-center justify-between px-6 sm:px-10">
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center shrink-0 font-display text-[24px] leading-none tracking-[-0.02em] text-foreground"
          >
            Ordexe
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-[14px] text-ink-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <a
              href="https://ordexe.app/signin"
              className="rounded-full px-4 py-2 text-[14px] font-medium text-ink-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
            >
              Sign in
            </a>
            <a
              href="https://ordexe.app/signin"
              className="btn-primary group px-5 py-2.5 text-[13.5px]"
            >
              Get started
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border-[0.5px] border-border bg-surface text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.9} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.9} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile backdrop scrim */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`md:hidden fixed inset-0 top-[68px] z-10 bg-black/25 dark:bg-black/55 backdrop-blur-[2px] transition-opacity duration-200 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Architectural hairline mobile drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed inset-x-0 top-[68px] z-20 sm:px-6 transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] grid ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100 pointer-events-auto"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mx-auto max-w-7xl border-x-[0.5px] border-b-[0.5px] border-border bg-background shadow-[0_24px_48px_-20px_rgba(16,24,40,0.22)]">
            <nav className="divide-y-[0.5px] divide-border">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center justify-between px-6 py-5 bg-background hover:bg-surface-subtle transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-ink-muted">
                      {item.code}
                    </span>
                    <span className="font-display text-[26px] leading-none tracking-[-0.025em] text-foreground">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              ))}
            </nav>

            <div className="illustration-grid grid grid-cols-2 gap-3 border-t-[0.5px] border-border px-6 py-5">
              <a
                href="https://ordexe.app/signin"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="btn-secondary w-full py-3 text-[14px]"
              >
                Sign in
              </a>
              <a
                href="https://ordexe.app/signin"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="btn-primary group w-full py-3 text-[14px]"
              >
                Get started
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
