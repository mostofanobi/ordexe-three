"use client";

import { ArrowRight } from "lucide-react";

const CASES = [
  {
    src: "/illustrations/tax-form-stamp.svg",
    alt: "Approved document stamp illustration",
    title: "Credit underwriting",
    desc: "Automate underwriting, validate documents, and generate decision-ready insights.",
  },
  {
    src: "/illustrations/multi-currency-wallet.svg",
    alt: "Multi-currency business account illustration",
    title: "Account opening & onboarding",
    desc: "Run identity checks, detect anomalies, and enforce compliance policies.",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="bg-background sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border">
        <div className="px-6 sm:px-10 pt-20 pb-14 text-center border-b-[0.5px] border-border">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Use Cases
          </span>
          <h2 className="mt-4 text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
            Built for real-world decisions
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y-[0.5px] lg:divide-y-0 lg:divide-x-[0.5px] divide-border">
          {CASES.map((c) => (
            <div
              key={c.title}
              className="flex flex-col justify-between bg-background"
            >
              <div className="p-6 sm:p-9">
                <h3 className="text-[24px] font-normal tracking-[-0.02em] text-foreground">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.6] text-ink-secondary max-w-md">
                  {c.desc}
                </p>
                <a
                  href="#demo"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent hover:text-accent-hover transition-colors"
                >
                  Request Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="w-full aspect-[16/11] border-t-[0.5px] border-border illustration-grid overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.src}
                  alt={c.alt}
                  width={1000}
                  height={1000}
                  className="h-full w-auto max-w-full object-contain block scale-[1.16] origin-center"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
