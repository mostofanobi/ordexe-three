"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { HeroIsoScene } from "./HeroIsoScene";

gsap.registerPlugin(useGSAP);

interface HeroSlide {
  title: string;
  desc: string;
  badge?: string;
}

const SLIDES: HeroSlide[] = [
  {
    title: "Start free",
    badge: "Free",
    desc: "Unlimited products & 30 orders/month. No card needed.",
  },
  {
    title: "0% commission",
    desc: "Keep 100% of every sale with zero transaction fees.",
  },
  {
    title: "WhatsApp orders",
    desc: "Complete orders arrive neatly formatted in your inbox.",
  },
  {
    title: "Easy setup",
    desc: "Pick a name, add products, and go live in minutes.",
  },
  {
    title: "Custom store",
    badge: "Pro",
    desc: "Your logo, brand colors, coupons, and custom domain.",
  },
];

const SLIDE_DURATION = 5; // seconds
const EXIT_DURATION = 0.6; // seconds

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);

  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  // New bar fills while the old one is still leaving to the right
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      bars.current.forEach((bar, idx) => {
        if (!bar || idx === activeIdx) return;
        gsap.to(bar, {
          xPercent: 100,
          duration: reduced ? 0 : EXIT_DURATION,
          ease: "power2.inOut",
          overwrite: true,
        });
      });

      gsap.fromTo(
        bars.current[activeIdx],
        { xPercent: 0, scaleX: reduced ? 1 : 0 },
        {
          scaleX: 1,
          duration: SLIDE_DURATION,
          ease: "none",
          overwrite: true,
          onComplete: () => setActiveIdx((prev) => (prev + 1) % SLIDES.length),
        },
      );
    },
    { dependencies: [activeIdx] },
  );

  return (
    <section id="top" className="sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background flex flex-col lg:h-[calc(100svh-68px)] lg:min-h-[580px] lg:max-h-[820px]">
        {/* Top 50/50 split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-0">
          {/* Left: copy & CTAs */}
          <div className="flex flex-col justify-center px-6 sm:px-10 py-14 sm:py-20 lg:py-14 border-b-[0.5px] lg:border-b-0 lg:border-r-[0.5px] border-border">
            <h1 className="text-5xl font-normal leading-[1.08] tracking-[-0.03em] text-foreground">
              Launch a beautiful,
              <br className="hidden sm:block" /> mobile-friendly online
              <br className="hidden sm:block" /> store in minutes.
            </h1>

            <p className="mt-6 max-w-[440px] text-[15.5px] sm:text-[16.5px] leading-[1.62] tracking-[-0.008em] text-ink-secondary [text-wrap:pretty]">
              Easily manage your entire product catalog and receive customer
              orders directly in your WhatsApp inbox — without paying any
              commissions or transaction fees.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="https://ordexe.app/signin"
                className="btn-primary group px-7 py-3.5 text-[14.5px] tracking-[-0.01em]"
              >
                Get started
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#benefits"
                className="btn-secondary px-7 py-3.5 text-[14.5px] tracking-[-0.01em]"
              >
                Keep exploring
              </a>
            </div>
          </div>

          {/* Right: diagonal hatch illustration panel with tall 5-layer stack */}
          <div className="illustration-grid flex items-center justify-center min-h-[420px] sm:min-h-[480px] lg:min-h-0 h-full overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              <HeroIsoScene activeIdx={activeIdx} onSelect={setActiveIdx} />
            </div>
          </div>
        </div>

        {/* Bottom full-width auto-sliding feature strip */}
        <div className="shrink-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t-[0.5px] border-border bg-background divide-y-[0.5px] sm:divide-y-[0.5px] lg:divide-y-0 lg:divide-x-[0.5px] divide-border">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className={`relative flex flex-col justify-start text-left px-6 py-4 sm:py-5 transition-colors duration-200 cursor-pointer ${
                  idx === 0 ? "sm:pl-10" : ""
                } ${
                  isActive ? "bg-surface" : "bg-background"
                } ${idx === SLIDES.length - 1 ? "col-span-2 sm:col-span-1 sm:pr-10" : ""}`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`text-[13.5px] font-medium leading-tight tracking-[-0.01em] transition-colors duration-200 ${
                      isActive ? "text-foreground" : "text-ink-muted"
                    }`}
                  >
                    {slide.title}
                  </span>
                  {slide.badge && (
                    <span
                      className={`font-mono rounded-full border-[0.5px] px-2 py-0.5 text-[9.5px] font-semibold uppercase leading-none tracking-[0.06em] transition-colors duration-200 ${
                        slide.badge === "Free"
                          ? "border-accent/25 bg-accent-soft text-accent"
                          : "border-border-strong bg-surface-subtle text-ink-secondary"
                      }`}
                    >
                      {slide.badge}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-2 text-[12.5px] leading-[1.48] transition-colors duration-200 ${
                    isActive ? "text-ink-secondary" : "text-ink-muted"
                  }`}
                >
                  {slide.desc}
                </p>

                {/* Top progress line, always mounted so it can exit */}
                <span className="absolute top-0 left-0 h-[2px] w-full overflow-hidden">
                  <span
                    ref={(node) => {
                      bars.current[idx] = node;
                    }}
                    className="block h-full w-full origin-left bg-accent"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
