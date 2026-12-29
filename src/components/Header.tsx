"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Features", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "https://ordexe.app/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      {/* Framed 1280px Header */}
      <header className="page-stripes border-b-[0.5px] border-border backdrop-blur-md sm:px-6 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background flex h-[68px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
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

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border-[0.5px] border-border bg-surface text-foreground cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t-[0.5px] border-border bg-background px-5 py-4 space-y-1 shadow-lg">
            {[
              ...NAV_ITEMS,
              { label: "Sign in", href: "https://ordexe.app/signin" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-full px-4 py-2.5 text-[14.5px] font-medium text-foreground hover:bg-surface-subtle"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://ordexe.app/signin"
              onClick={() => setMobileOpen(false)}
              className="btn-primary group mt-3 w-full py-3 text-[14px]"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        )}
      </header>
    </div>
  );
}
