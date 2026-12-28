"use client";

import React, { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const FAQS = [
  {
    q: "How quickly can we launch our first underwriting or onboarding flow?",
    a: "Most teams connect their initial data sources, configure natural-language policies, and run shadow decisions in days rather than quarters — with no heavy engineering sprint required.",
  },
  {
    q: "What data sources does Rekord connect to?",
    a: "Rekord pulls and cross-checks credit bureaus, company registries, financial documents, open banking feeds, sanctions/PEP lists, and adverse media inside one unified context graph.",
  },
  {
    q: "Can risk and credit teams update policies without waiting on engineering?",
    a: "Yes. Write and update rules in plain natural language, preview their impact before publishing, and maintain full version history across every policy change.",
  },
  {
    q: "How do you handle auditability and regulatory compliance?",
    a: "Every data point, policy evaluation, AI agent step, and human override is recorded with a complete lineage back to its source — giving regulators, auditors, and boards a defensible trail.",
  },
  {
    q: "Does Rekord replace our human analysts?",
    a: "No. Rekord automates repetitive collection, verification, and routine checks so analysts can focus their judgment on nuanced or edge cases — with all context already gathered.",
  },
  {
    q: "Can we integrate Rekord with our existing core banking or CRM stack?",
    a: "Yes. Rekord connects via REST APIs and webhooks so decisions, case statuses, and verified entity profiles sync smoothly with your existing systems.",
  },
];

export function Faq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".faq-row", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: { trigger: ".faq-list", start: "top 85%", once: true },
        clearProps: "transform",
      });
    },
    { scope: sectionRef },
  );

  // Open and close: height, fade and slide run together.
  useGSAP(
    () => {
      const still = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      gsap.utils.toArray<HTMLElement>(".faq-panel").forEach((panel, idx) => {
        const open = idx === openIdx;
        gsap.to(panel, {
          height: open ? "auto" : 0,
          duration: still ? 0 : 0.3,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(panel, {
          autoAlpha: open ? 1 : 0,
          duration: still ? 0 : open ? 0.25 : 0.15,
          ease: "power1.out",
          overwrite: "auto",
        });
        gsap.to(panel.firstElementChild, {
          y: open ? 0 : -8,
          duration: still ? 0 : 0.3,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    },
    { scope: sectionRef, dependencies: [openIdx] },
  );

  return (
    <section id="faq" ref={sectionRef} className="bg-background">
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left heading column */}
          <div className="lg:col-span-4 px-6 sm:px-10 py-16 lg:py-20 lg:border-r-[0.5px] border-b-[0.5px] lg:border-b-0 border-border">
            <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              FAQ
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
              Frequently asked questions
            </h2>
          </div>

          {/* Right accordion list */}
          <div className="faq-list lg:col-span-8 divide-y-[0.5px] divide-border">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`faq-row ${isOpen ? "bg-surface-subtle" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="group flex w-full items-center justify-between gap-6 px-6 sm:px-10 py-6 text-left hover:bg-surface-subtle cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[17.5px] font-normal leading-[1.35] text-foreground">
                      {item.q}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className={`h-4 w-4 shrink-0 transition duration-300 ease-out ${
                        isOpen
                          ? "rotate-180 text-foreground"
                          : "text-ink-muted group-hover:text-foreground"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3.5 6 8 10.5 12.5 6" />
                    </svg>
                  </button>
                  {/* Initial styles never change, so GSAP stays in control afterwards */}
                  <div
                    id={`faq-panel-${idx}`}
                    className="faq-panel overflow-hidden"
                    style={{
                      height: idx === 0 ? "auto" : 0,
                      visibility: idx === 0 ? "visible" : "hidden",
                    }}
                  >
                    <div className="px-6 sm:px-10 pb-6 pr-16 max-w-2xl text-[15px] leading-[1.65] text-ink-secondary">
                      {item.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
