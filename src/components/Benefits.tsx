"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { RiveCanvas } from "./RiveCanvas";

const BENEFITS = [
  {
    src: "/assets/benefit-1.riv",
    stateMachine: "main",
    title: "Data gathered, verified, ready.",
    desc: "Bureaus, registries, documents, open banking, adverse media. Automatically gathered, verified, and cross-checked so you don’t have to.",
  },
  {
    src: "/assets/benefit-2.riv",
    stateMachine: "State Machine 1",
    title: "Adapt on the fly.",
    desc: "Launch a new product, enter a new market, update a policy or add another data source without waiting on engineering.",
  },
  {
    src: "/assets/benefit-3.riv",
    stateMachine: "State Machine 1",
    title: "See why, not just what.",
    desc: "Every data point, rule, and decision traces back to its source. Your team sees the full chain as they work, not after the fact.",
  },
  {
    src: "/assets/benefit-4.riv",
    stateMachine: "State Machine 1",
    title: "Every decision, defensible.",
    desc: "Full audit trail across data, rules, and agents. Ready for your regulator, your board, or anyone who asks.",
  },
];

const ROWS = [BENEFITS.slice(0, 2), BENEFITS.slice(2, 4)];

export function Benefits() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".benefit-row", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".benefits-matrix",
          start: "top 82%",
          once: true,
        },
        clearProps: "transform",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="benefits" ref={sectionRef} className="bg-background">
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border">
        <div className="px-6 sm:px-10 pt-20 pb-14 border-b-[0.5px] border-border">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Benefits
          </span>
          <h2 className="mt-4 max-w-[700px] text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
            Built to enable credit and risk teams to do their best work.
          </h2>
          <p className="mt-3 max-w-[560px] text-[16px] leading-[1.55] text-ink-secondary">
            Rekord handles the operational work so your credit &amp; risk teams don’t have to
          </p>
        </div>

        <div className="benefits-matrix">
          {ROWS.map(([left, right], rowIdx) => (
            <div
              key={rowIdx}
              className={`benefit-row grid grid-cols-1 md:grid-cols-2 ${
                rowIdx === 0 ? "border-b-[0.5px] border-border" : ""
              }`}
            >
              {/* Left image */}
              <div className="order-1 md:order-1 w-full h-[260px] sm:h-[320px] lg:h-[380px] bg-surface-subtle border-b-[0.5px] md:border-r-[0.5px] border-border overflow-hidden">
                <RiveCanvas
                  src={left.src}
                  stateMachines={left.stateMachine}
                  fit="contain"
                  ariaLabel={left.title}
                />
              </div>

              {/* Left copy */}
              <div className="order-2 md:order-3 p-6 sm:p-8 bg-background border-b-[0.5px] md:border-b-0 md:border-r-[0.5px] border-border">
                <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-foreground">
                  {left.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                  {left.desc}
                </p>
              </div>

              {/* Right image */}
              <div className="order-3 md:order-2 w-full h-[260px] sm:h-[320px] lg:h-[380px] bg-surface-subtle border-b-[0.5px] border-border overflow-hidden">
                <RiveCanvas
                  src={right.src}
                  stateMachines={right.stateMachine}
                  fit="contain"
                  ariaLabel={right.title}
                />
              </div>

              {/* Right copy */}
              <div className="order-4 md:order-4 p-6 sm:p-8 bg-background">
                <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-foreground">
                  {right.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                  {right.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
