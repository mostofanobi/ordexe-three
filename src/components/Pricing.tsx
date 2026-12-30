"use client";

import { useState } from "react";
import { Check } from "lucide-react";

type Billing = "monthly" | "yearly";

interface Plan {
  code: string;
  name: string;
  popular?: boolean;
  monthlyPrice: string;
  yearlyPrice: string;
  monthlyNote: string;
  yearlyNote: string;
  tagline: string;
  listHeader: string;
  features: string[];
  cta: string;
}

const PLANS: Plan[] = [
  {
    code: "01",
    name: "Basic",
    monthlyPrice: "৳0",
    yearlyPrice: "৳0",
    monthlyNote: "Free forever · no card required",
    yearlyNote: "Free forever · no card required",
    tagline: "Start selling for free.",
    listHeader: "What's included",
    features: [
      "Unlimited products",
      "1 image per product",
      "CSV import",
      "30 orders per month",
      "1 staff account",
    ],
    cta: "Start for free",
  },
  {
    code: "02",
    name: "Pro",
    popular: true,
    monthlyPrice: "৳499",
    yearlyPrice: "৳416",
    monthlyNote: "Billed monthly",
    yearlyNote: "Billed yearly at ৳4,990",
    tagline: "For shops that are growing.",
    listHeader: "Everything in Basic, plus",
    features: [
      "Unlimited images per product",
      "Unlimited orders per month",
      "Remove SEO branding",
      "Multiple stores",
    ],
    cta: "Get started with Pro",
  },
  {
    code: "03",
    name: "Growth",
    monthlyPrice: "৳1,299",
    yearlyPrice: "৳1,083",
    monthlyNote: "Billed monthly",
    yearlyNote: "Billed yearly at ৳12,990",
    tagline: "For busy shops with a team.",
    listHeader: "Everything in Pro, plus",
    features: [
      "Remove Ordexe branding",
      "Unlimited staff accounts",
      "Dedicated support",
    ],
    cta: "Get started with Growth",
  },
];

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <section
      id="pricing"
      className="w-full text-foreground sm:px-6 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background">
        {/* Header + billing toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 px-6 sm:px-10 pt-20 pb-14 border-b-[0.5px] border-border">
          <div>
            <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Pricing
            </span>
            <h2 className="mt-4 text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
              Plans and pricing
            </h2>
            <p className="mt-3 max-w-[460px] text-[16px] leading-[1.55] text-ink-secondary">
              Start free with zero sales commission. Paying yearly saves up to
              17%.
            </p>
          </div>

          {/* Toggle */}
          <div className="inline-flex self-start sm:self-end items-center rounded-full border-[0.5px] border-border bg-surface-subtle p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                billing === "monthly"
                  ? "bg-surface text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.06)]"
                  : "text-ink-secondary hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                billing === "yearly"
                  ? "bg-surface text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.06)]"
                  : "text-ink-secondary hover:text-foreground"
              }`}
            >
              <span>Yearly</span>
              <span className="font-mono rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold tracking-[0.02em] text-accent">
                −17%
              </span>
            </button>
          </div>
        </div>

        {/* 3-column architectural hairline pricing grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y-[0.5px] lg:divide-y-0 lg:divide-x-[0.5px] divide-border border-b-[0.5px] border-border">
          {PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const price =
              billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
            const note =
              billing === "yearly" ? plan.yearlyNote : plan.monthlyNote;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between ${
                  isPopular ? "bg-surface" : "bg-background"
                }`}
              >
                {isPopular && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}

                <div>
                  {/* Plan header + price block */}
                  <div
                    className={`p-7 sm:p-9 border-b-[0.5px] border-border ${
                      isPopular ? "illustration-grid" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        {plan.code} / {plan.name}
                      </span>
                      {isPopular && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border-[0.5px] border-accent/30 bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="price-val mt-6 flex items-baseline gap-1.5">
                      <span className="tabular-nums text-[46px] sm:text-[52px] font-display leading-none tracking-[-0.03em] text-foreground">
                        {price}
                      </span>
                      {price !== "৳0" && (
                        <span className="font-mono text-[12px] text-ink-secondary">
                          /mo
                        </span>
                      )}
                    </div>

                    <p className="price-val mt-3 font-mono text-[11px] uppercase tracking-[0.04em] text-ink-muted">
                      {note}
                    </p>
                  </div>

                  {/* Features block */}
                  <div className="p-7 sm:p-9">
                    <p className="text-[15px] font-medium text-foreground">
                      {plan.tagline}
                    </p>

                    <p className="mt-5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                      {plan.listHeader}
                    </p>

                    <ul className="mt-4 space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-3 text-[14.5px] text-ink-secondary"
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[0.5px] ${
                              isPopular
                                ? "border-accent/40 bg-accent-soft text-accent"
                                : "border-border-strong bg-surface-subtle text-ink-secondary"
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-9 pb-7 sm:pb-9 pt-2">
                  <a
                    href="https://ordexe.app/signin"
                    className={`w-full px-5 py-3 text-[14px] ${
                      isPopular ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <p className="mx-auto max-w-2xl px-6 sm:px-10 py-8 text-center text-[12.5px] leading-[1.6] text-ink-muted">
          Monthly = 30 days, yearly = 365 days. A 2–3.3% processing charge is
          added on the payment page, depending on the method. No automatic
          renewals: we email an invoice before your plan ends.{" "}
          <a
            href="https://ordexe.app/refund"
            className="text-foreground underline underline-offset-4 hover:text-accent transition-colors"
          >
            Refund policy
          </a>
        </p>
      </div>
    </section>
  );
}
