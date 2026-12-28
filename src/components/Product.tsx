"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { RiveCanvas } from "./RiveCanvas";

const FEATURES = [
  {
    src: "/assets/feature-1.riv",
    stateMachine: "State Machine 1",
    title: "Unified data view.",
    desc: "Every signal Rekord gathers, via APIs or AI agents, is unified into one context graph that understands how data points relate and which entity they belong to. Your team and AI agents work from a single source of truth, not ten.",
  },
  {
    src: "/assets/feature-2.riv",
    stateMachine: "State Machine 1",
    title: "Workflow orchestration.",
    desc: "Design, run, and change any decision process yourself. Connect data, policy, AI agents, and human review in the order you choose.",
  },
  {
    src: "/assets/feature-3.riv",
    stateMachine: "State Machine 1",
    title: "Dynamic policy engine.",
    desc: "Write your policies in natural language. Rekord enforces them consistently, every time, and versions every change.",
  },
  {
    src: "/assets/feature-4.riv",
    stateMachine: "State Machine 1",
    title: "AI case management.",
    desc: "Rekord handles the routine work and hands your team the cases that need human judgement, with the context already gathered.",
  },
];

const ROWS = [FEATURES.slice(0, 2), FEATURES.slice(2, 4)];

export function Product() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".feat-row", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".feat-grid",
          start: "top 82%",
          once: true,
        },
        clearProps: "transform",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="product" ref={sectionRef} className="bg-background">
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border">
        <div className="px-6 sm:px-10 pt-20 pb-14 border-b-[0.5px] border-border">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Product
          </span>
          <h2 className="mt-4 max-w-[740px] text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
            Powerful building blocks every credit and risk leader needs
          </h2>
        </div>

        <div className="feat-grid">
          {ROWS.map(([left, right], rowIdx) => (
            <div
              key={rowIdx}
              className={`feat-row grid grid-cols-1 md:grid-cols-2 ${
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
