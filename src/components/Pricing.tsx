"use client";

import React, { useRef, useState } from "react";
import { Check, Flame } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

type Billing = "monthly" | "yearly";

interface Plan {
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
    name: "Basic",
    monthlyPrice: "৳0",
    yearlyPrice: "৳0",
    monthlyNote: "Free forever, no card required",
    yearlyNote: "Free forever, no card required",
    tagline: "Start selling for free.",
    listHeader: "What's included:",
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
    name: "Pro",
    popular: true,
    monthlyPrice: "৳499",
    yearlyPrice: "৳416",
    monthlyNote: "Billed monthly",
    yearlyNote: "Billed yearly at ৳4,990",
    tagline: "For shops that are growing.",
    listHeader: "Everything in Basic, plus:",
    features: [
      "Unlimited images per product",
      "Unlimited orders per month",
      "Remove SEO branding",
      "Multiple stores",
    ],
    cta: "Get started with Pro",
  },
  {
    name: "Growth",
    monthlyPrice: "৳1,299",
    yearlyPrice: "৳1,083",
    monthlyNote: "Billed monthly",
    yearlyNote: "Billed yearly at ৳12,990",
    tagline: "For busy shops with a team.",
    listHeader: "Everything in Pro, plus:",
    features: [
      "Remove Ordexe branding",
      "Unlimited staff accounts",
      "Dedicated support",
    ],
    cta: "Get started with Growth",
  },
];

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [billing, setBilling] = useState<Billing>("yearly");

  useGSAP(
    () => {
      gsap.from(".price-val", {
        y: 6,
        opacity: 0,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform",
      });
    },
    { scope: sectionRef, dependencies: [billing] }
  );

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border">
        {/* Header + billing toggle */}
        <div className="px-6 sm:px-10 pt-20 pb-14 text-center border-b-[0.5px] border-border">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Pricing
          </span>
          <h2 className="mt-4 text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
            Plans and Pricing
          </h2>
          <p className="mt-3 text-[16px] leading-[1.55] text-ink-secondary">
            Start free today. Paying yearly saves up to 17%.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex items-center rounded-full border-[0.5px] border-border bg-surface-subtle p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                billing === "monthly"
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-ink-secondary hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                billing === "yearly"
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-ink-secondary hover:text-foreground"
              }`}
            >
              <span>Yearly</span>
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                Save 17%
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
                className={`flex flex-col justify-between p-7 sm:p-9 ${
                  isPopular ? "bg-surface" : "bg-background"
                }`}
              >
                <div>
                  {/* Plan title + popular badge */}
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-[20px] font-normal tracking-[-0.02em] text-foreground">
                      {plan.name}
                    </h3>
                    {isPopular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-medium text-accent">
                        <Flame className="h-3 w-3" />
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="price-val mt-5 flex items-baseline gap-1">
                    <span className="tabular-nums text-[46px] sm:text-[52px] font-medium leading-none tracking-[-0.03em] text-foreground">
                      {price}
                    </span>
                    {price !== "৳0" && (
                      <span className="text-[14.5px] text-ink-secondary">
                        /month
                      </span>
                    )}
                  </div>

                  <p className="price-val mt-2.5 text-[13px] text-ink-muted">
                    {note}
                  </p>

                  <p className="mt-6 text-[14.5px] font-medium text-foreground">
                    {plan.tagline}
                  </p>

                  <p className="mt-4 text-[13.5px] text-ink-secondary">
                    {plan.listHeader}
                  </p>

                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-[14.5px] text-ink-secondary"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-accent"
                          strokeWidth={2.2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#demo"
                  className={`mt-10 flex w-full items-center justify-center rounded-[6px] px-5 py-3 text-[14px] font-medium transition-colors ${
                    isPopular
                      ? "bg-accent text-white hover:bg-accent-hover"
                      : "border-[0.5px] border-border bg-surface-subtle text-foreground hover:border-border-strong hover:bg-surface"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <p className="mx-auto max-w-2xl px-6 sm:px-10 py-8 text-center text-[12.5px] leading-[1.6] text-ink-muted">
          Monthly = 30 days, yearly = 365 days. A 2–3.3% processing charge is added on the payment page, depending on the method. No automatic renewals: we email an invoice before your plan ends.{" "}
          <a
            href="#faq"
            className="text-foreground underline underline-offset-4 hover:text-accent transition-colors"
          >
            Refund policy
          </a>
        </p>
      </div>
    </section>
  );
}
