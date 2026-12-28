"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronDown, Menu, Plus, X } from "lucide-react";

const PRODUCT_ITEMS = [
  { title: "Unified Data View", desc: "All data in one connected profile." },
  { title: "Workflow Orchestration", desc: "Control how decisions run." },
  { title: "Case Management", desc: "Cases ready with full context." },
  { title: "Policy Engine", desc: "Rules turned into clear decisions." },
];

const SOLUTION_ITEMS = [
  { title: "Credit Underwriting", desc: "Faster, smarter loan decisions." },
  { title: "Onboarding", desc: "Verify and approve users instantly." },
];

export function Header() {
  const [drop, setDrop] = useState<"product" | "solution" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      {/* Announcement Bar */}
      <div className="bg-foreground text-background text-center px-4 py-2 text-[12.5px]">
        <a
          href="#demo"
          className="inline-flex items-center gap-2 hover:text-accent-soft transition-colors"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Announcing our Pre-Seed raise with Point Nine</span>
          <ArrowRight className="h-3.5 w-3.5 opacity-80" />
        </a>
      </div>

      {/* Framed 1280px Header */}
      <header className="border-b-[0.5px] border-border bg-background backdrop-blur-md">
        <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border flex h-[64px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="inline-flex items-center shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo.svg"
              alt="Rekord"
              width={88}
              height={22}
              className="h-[22px] w-auto block"
            />
          </a>

          <nav className="hidden md:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setDrop("product")}
              onMouseLeave={() => setDrop(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-[6px] px-3.5 py-2 text-[14px] text-ink-secondary hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
              >
                Product
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              {drop === "product" && (
                <div className="absolute left-0 top-full pt-1.5 w-[280px]">
                  <div className="rounded-[10px] border-[0.5px] border-border bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(43,43,43,0.14)]">
                    {PRODUCT_ITEMS.map((item) => (
                      <a
                        key={item.title}
                        href="#product"
                        onClick={() => setDrop(null)}
                        className="block rounded-[7px] px-3 py-2.5 hover:bg-surface-subtle transition-colors"
                      >
                        <p className="text-[13.5px] font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-ink-secondary mt-0.5">
                          {item.desc}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setDrop("solution")}
              onMouseLeave={() => setDrop(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-[6px] px-3.5 py-2 text-[14px] text-ink-secondary hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
              >
                Solution
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              {drop === "solution" && (
                <div className="absolute left-0 top-full pt-1.5 w-[250px]">
                  <div className="rounded-[10px] border-[0.5px] border-border bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(43,43,43,0.14)]">
                    {SOLUTION_ITEMS.map((item) => (
                      <a
                        key={item.title}
                        href="#use-cases"
                        onClick={() => setDrop(null)}
                        className="block rounded-[7px] px-3 py-2.5 hover:bg-surface-subtle transition-colors"
                      >
                        <p className="text-[13.5px] font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-ink-secondary mt-0.5">
                          {item.desc}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#benefits"
              className="rounded-[6px] px-3.5 py-2 text-[14px] text-ink-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
            >
              About Us
            </a>
            <a
              href="#footer"
              className="rounded-[6px] px-3.5 py-2 text-[14px] text-ink-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
            >
              Blog
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="#demo"
              className="px-3.5 py-2 text-[13.5px] font-medium text-ink-secondary hover:text-foreground transition-colors"
            >
              Login
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 rounded-[6px] bg-accent px-4 py-2 text-[13.5px] font-medium text-white hover:bg-accent-hover transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Request Demo
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-[6px] border-[0.5px] border-border bg-white text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t-[0.5px] border-border bg-background px-5 py-4 space-y-1 shadow-lg">
            {[
              { label: "Product", href: "#product" },
              { label: "Solution", href: "#use-cases" },
              { label: "About Us", href: "#benefits" },
              { label: "Blog", href: "#footer" },
              { label: "Login", href: "#demo" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-[6px] px-3 py-2.5 text-[14.5px] font-medium text-foreground hover:bg-surface-subtle"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#demo"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-1.5 rounded-[6px] bg-accent py-2.5 text-[14px] font-medium text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Request Demo
            </a>
          </div>
        )}
      </header>
    </div>
  );
}
