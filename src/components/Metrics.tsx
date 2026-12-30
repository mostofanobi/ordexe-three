"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const METRICS: Array<{
  prefix?: string;
  target: string;
  suffix: string;
  label: string;
}> = [
  {
    target: "120",
    suffix: "+",
    label: "Stores created",
  },
  {
    target: "1,800",
    suffix: "+",
    label: "Orders sent on WhatsApp",
  },
  {
    prefix: "৳",
    target: "1.2",
    suffix: "M+",
    label: "Total sales processed",
  },
];

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const reels = gsap.utils.toArray<HTMLElement>(".metric-reel");
      reels.forEach((reel, idx) => {
        const digit = Number(reel.dataset.digit ?? 0);
        const yPercent = -(digit * 10);

        if (reduced) {
          gsap.set(reel, { yPercent });
          return;
        }

        gsap.fromTo(
          reel,
          { yPercent: 0 },
          {
            yPercent,
            duration: 1.15 + idx * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="sm:px-6 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y-[0.5px] md:divide-y-0 md:divide-x-[0.5px] divide-border">
          {METRICS.map((m) => (
            <div key={m.label} className="px-6 py-12 sm:py-16 text-center">
              <p
                aria-label={`${m.prefix ?? ""}${m.target}${m.suffix}`}
                className="font-display tabular-nums inline-flex items-center justify-center text-[48px] sm:text-[56px] font-normal leading-[1.1] tracking-[-0.028em] text-foreground"
              >
                <span aria-hidden="true" className="inline-flex items-center">
                  {m.prefix && (
                    <span className="inline-block leading-[1.1]">
                      {m.prefix}
                    </span>
                  )}
                  {m.target.split("").map((char, charIdx) => {
                    if (char === "." || char === ",") {
                      return (
                        <span
                          key={charIdx}
                          className="inline-block leading-[1.1]"
                        >
                          {char}
                        </span>
                      );
                    }
                    return (
                      <span
                        key={charIdx}
                        className="inline-block h-[1.1em] overflow-hidden align-top"
                      >
                        <span
                          className="metric-reel flex flex-col will-change-transform"
                          data-digit={char}
                        >
                          {DIGITS.map((d) => (
                            <span
                              key={d}
                              className="block h-[1.1em] leading-[1.1]"
                            >
                              {d}
                            </span>
                          ))}
                        </span>
                      </span>
                    );
                  })}
                  <span className="inline-block leading-[1.1]">{m.suffix}</span>
                </span>
              </p>
              <p className="mt-2.5 text-[15px] text-ink-secondary">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
