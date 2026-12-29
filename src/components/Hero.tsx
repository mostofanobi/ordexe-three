"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { LiniqoFigure } from "./LiniqoFigure";

gsap.registerPlugin(useGSAP);

interface HeroSlide {
  title: string;
  desc: string;
  badge?: string;
  liniqoId: string;
  label: string;
}

const SLIDES: HeroSlide[] = [
  {
    title: "Storefront",
    desc: "Mobile-friendly online store live in minutes.",
    liniqoId: "app-store-phones",
    label: "Interactive mobile storefront preview",
  },
  {
    title: "WhatsApp",
    desc: "Receive formatted orders straight in your inbox.",
    liniqoId: "checkout-counter",
    label: "Checkout to WhatsApp order flow",
  },
  {
    title: "Catalog",
    desc: "Products, variants, photos, and CSV import.",
    liniqoId: "product-gallery-tiles",
    label: "Product catalog tiles",
  },
  {
    title: "Discounts",
    badge: "Pro",
    desc: "Coupons, delivery zones, and custom domains.",
    liniqoId: "budget-envelopes",
    label: "Discounts and delivery options",
  },
  {
    title: "Analytics",
    desc: "Track orders, revenue, and repeat buyers.",
    liniqoId: "analytics-bars",
    label: "Store analytics bar chart",
  },
];

const SLIDE_DURATION = 5; // seconds
const EXIT_DURATION = 0.6; // seconds

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);

  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const figure = useRef<HTMLDivElement>(null);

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

      if (!reduced) {
        gsap.fromTo(
          figure.current,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: EXIT_DURATION,
            ease: "power1.out",
            overwrite: true,
          },
        );
      }
    },
    { dependencies: [activeIdx] },
  );

  const activeSlide = SLIDES[activeIdx];

  return (
    <section id="top" className="sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background flex flex-col lg:h-[calc(100svh-68px)] lg:min-h-[580px] lg:max-h-[820px]">
        {/* Top 50/50 split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-0">
          {/* Left: copy & CTAs */}
          <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-12 sm:py-16 lg:py-10 border-b-[0.5px] lg:border-b-0 lg:border-r-[0.5px] border-border">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.06] tracking-[-0.03em] text-foreground">
              Launch a beautiful, mobile-friendly online store in minutes.
            </h1>

            <p className="mt-5 max-w-[500px] text-[16px] sm:text-[17.5px] leading-[1.6] text-ink-secondary">
              Easily manage your entire product catalog and receive customer
              orders directly in your WhatsApp inbox — without paying any
              commissions or transaction fees.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://ordexe.app/signin"
                className="btn-primary group px-7 py-3.5 text-[15px]"
              >
                Get started
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="btn-secondary px-7 py-3.5 text-[15px]"
              >
                Keep exploring
              </a>
            </div>
          </div>

          {/* Right: diagonal hatch illustration panel */}
          <div className="illustration-grid flex items-center justify-center min-h-[300px] sm:min-h-[360px] lg:min-h-0 overflow-hidden p-2 lg:p-4">
            <div
              ref={figure}
              className="w-full max-w-[540px] max-h-full flex items-center justify-center scale-[1.06] origin-center"
            >
              <LiniqoFigure
                key={activeSlide.liniqoId}
                id={activeSlide.liniqoId}
                label={activeSlide.label}
                className="w-full max-h-full"
              />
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
                className={`relative text-left px-5 py-4 sm:px-6 sm:py-5 transition-colors duration-200 cursor-pointer ${
                  isActive ? "bg-surface" : "bg-background"
                } ${idx === SLIDES.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[14px] font-medium leading-tight transition-colors duration-200 ${
                      isActive ? "text-foreground" : "text-ink-muted"
                    }`}
                  >
                    {slide.title}
                  </span>
                  {slide.badge && (
                    <span className="rounded-full bg-ink-secondary/80 px-2 py-0.5 text-[10.5px] font-medium leading-none text-white">
                      {slide.badge}
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-[13px] leading-[1.45] text-ink-secondary">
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
