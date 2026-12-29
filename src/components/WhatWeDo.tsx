"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { RiveCanvas } from "./RiveCanvas";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

const HEADER_OFFSET = 68;

interface PanelItem {
  id: string;
  phase: "SETUP" | "SELL" | "GROW";
  label: string;
  headline: string;
  desc: string;
  rivSrc: string;
  stateMachine: string;
}

const PANELS: PanelItem[] = [
  {
    id: "wd-setup",
    phase: "SETUP",
    label: "Create your store",
    headline: "Set up your storefront in minutes.",
    desc: "Pick a name, upload a logo, choose your brand color, and get a shareable link at yourstore.ordexe.app.",
    rivSrc: "/assets/feature-1.riv",
    stateMachine: "State Machine 1",
  },
  {
    id: "wd-products",
    phase: "SETUP",
    label: "Add products",
    headline: "Build your catalog and go live instantly.",
    desc: "Add your products with photos, pricing, variants, and categories. Your catalog updates in real time on your store link.",
    rivSrc: "/assets/feature-2.riv",
    stateMachine: "State Machine 1",
  },
  {
    id: "wd-whatsapp",
    phase: "SELL",
    label: "Get orders on WhatsApp",
    headline: "Every order lands straight in your inbox.",
    desc: "Customers browse your store, add to cart, and place orders. The complete order arrives neatly formatted in your WhatsApp.",
    rivSrc: "/assets/feature-3.riv",
    stateMachine: "State Machine 1",
  },
  {
    id: "wd-customers",
    phase: "GROW",
    label: "Manage your customers",
    headline: "Turn shoppers into repeat buyers.",
    desc: "Every customer who orders is saved with their order count and total spent. Message them on WhatsApp in one tap.",
    rivSrc: "/assets/feature-4.riv",
    stateMachine: "State Machine 1",
  },
];

const PHASES: Array<{ name: PanelItem["phase"]; items: PanelItem[] }> = [
  { name: "SETUP", items: PANELS.filter((p) => p.phase === "SETUP") },
  { name: "SELL", items: PANELS.filter((p) => p.phase === "SELL") },
  { name: "GROW", items: PANELS.filter((p) => p.phase === "GROW") },
];

export function WhatWeDo() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  // Scroll-driven animations (created once)
  const { contextSafe } = useGSAP(
    () => {
      const el = (id: string) =>
        root.current!.querySelector<HTMLElement>(`#${id}`)!;

      // Which panel is active (matches when the phase fill bar starts)
      PANELS.forEach((panel) => {
        ScrollTrigger.create({
          trigger: el(panel.id),
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveId(panel.id);
            } else {
              setActiveId((cur) => (cur === panel.id ? null : cur));
            }
          },
        });
      });

      // Accent line of each phase fills as you scroll through it
      PHASES.forEach((group) => {
        gsap.fromTo(
          `[data-fill="${group.name}"]`,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el(group.items[0].id),
              start: "top 40%",
              endTrigger: el(group.items[group.items.length - 1].id),
              end: "bottom 40%",
              scrub: 0.6,
            },
          },
        );
      });

      // Pin the sidebar under the header (desktop only)
      gsap.matchMedia().add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: grid.current,
          pin: rail.current,
          pinSpacing: false,
          start: `top ${HEADER_OFFSET}px`,
          end: () => `bottom ${HEADER_OFFSET + rail.current!.offsetHeight}px`,
          invalidateOnRefresh: true,
        });
      });
    },
    { scope: root },
  );

  // Smooth scroll on click
  const scrollToPanel = contextSafe((e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    gsap.to(window, {
      scrollTo: { y: `#${id}`, offsetY: HEADER_OFFSET, autoKill: true },
      duration: reduced ? 0 : 1,
      ease: "power3.inOut",
      overwrite: true,
    });
    window.history.pushState(null, "", `#${id}`);
  });

  const activePhase = activeId
    ? (PANELS.find((p) => p.id === activeId)?.phase ?? null)
    : null;

  return (
    <section ref={root} id="how-it-works" className="bg-background">
      {/* Intro header band */}
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border border-b-[0.5px] px-6 sm:px-10 py-20 sm:py-28">
        <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          How It Works
        </span>
        <h2 className="mt-5 max-w-[680px] text-[36px] sm:text-[48px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-foreground">
          How Ordexe works
        </h2>
      </div>

      {/* Sticky 2-column vertical-rail showcase */}
      <div
        id="product-stack"
        className="mx-auto max-w-7xl border-x-[0.5px] border-border"
      >
        <div ref={grid} className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left sticky rail */}
          <aside className="hidden lg:block lg:col-span-4 border-r-[0.5px] border-border">
            <div ref={rail} className="px-10 py-16 space-y-9">
              {PHASES.map((group) => {
                const isGroupActive = activePhase === group.name;
                return (
                  <div key={group.name} className="relative pl-5">
                    {/* Track + scroll-driven fill */}
                    <span className="absolute inset-y-0 left-0 w-[2px] bg-border" />
                    <span
                      data-fill={group.name}
                      className="absolute inset-y-0 left-0 w-[2px] origin-top bg-accent"
                    />
                    <p
                      className={`font-semibold text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                        isGroupActive ? "text-accent" : "text-ink-muted"
                      }`}
                    >
                      {group.name}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {group.items.map((item) => {
                        const isItemActive = activeId === item.id;
                        return (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              onClick={(e) => scrollToPanel(e, item.id)}
                              aria-current={isItemActive ? "step" : undefined}
                              className={`block font-display leading-[1.4] transition-colors duration-300 ${
                                isItemActive
                                  ? "text-foreground"
                                  : "text-ink-muted hover:text-foreground"
                              }`}
                            >
                              {item.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right scrolling panels */}
          <div className="lg:col-span-8 divide-y-[0.5px] divide-border">
            {PANELS.map((panel) => (
              <article
                key={panel.id}
                id={panel.id}
                className="scroll-mt-[68px]"
              >
                <div className="px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pb-10">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent lg:hidden">
                    {panel.phase} · {panel.label}
                  </p>

                  <h3 className="mt-3 lg:mt-0 max-w-[580px] text-[26px] sm:text-[32px] font-normal leading-[1.18] tracking-[-0.025em] text-foreground">
                    {panel.headline}
                  </h3>

                  <p className="mt-3 max-w-[540px] text-[15.5px] leading-[1.6] text-ink-secondary">
                    {panel.desc}
                  </p>
                </div>

                {/* Full-width Rive canvas */}
                <div className="w-full h-[300px] sm:h-[380px] lg:h-[440px] border-t-[0.5px] border-border bg-surface-subtle overflow-hidden">
                  <RiveCanvas
                    src={panel.rivSrc}
                    stateMachines={panel.stateMachine}
                    fit="cover"
                    ariaLabel={panel.label}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
