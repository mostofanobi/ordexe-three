"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const METRICS = [
  {
    target: 74,
    decimals: 0,
    suffix: "%",
    label: "Reduction in time to decision",
  },
  { target: 2.9, decimals: 1, suffix: "X", label: "Cases per team member" },
  { target: 83, decimals: 0, suffix: "%", label: "Reduction in manual work" },
];

export function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      METRICS.forEach((m, idx) => {
        const el = document.getElementById(`metric-${idx}`);
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: m.target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(m.decimals)}${m.suffix}`;
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-background">
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y-[0.5px] md:divide-y-0 md:divide-x-[0.5px] divide-border">
          {METRICS.map((m, idx) => (
            <div key={m.label} className="px-6 py-12 sm:py-16 text-center">
              <p
                id={`metric-${idx}`}
                className="tabular-nums text-[48px] sm:text-[56px] font-normal leading-[60px] tracking-[-0.028em] text-foreground"
              >
                {m.decimals > 0 ? "0.0" : "0"}
                {m.suffix}
              </p>
              <p className="mt-2.5 text-[15px] text-ink-secondary">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
