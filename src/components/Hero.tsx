"use client";

import React, { useRef } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { RiveCanvas } from "./RiveCanvas";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-in", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.085,
        clearProps: "transform",
      }).from(
        ".hero-rive",
        {
          y: 26,
          opacity: 0,
          duration: 0.9,
          clearProps: "transform",
        },
        "-=0.45",
      );
    },
    { scope: heroRef },
  );

  return (
    <section id="top" ref={heroRef} className="bg-background">
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h1 className="hero-in text-4xl sm:text-5xl lg:text-6xl font-light">
            Launch a beautiful, mobile-friendly online store in minutes.
          </h1>

          <p className="hero-in mx-auto mt-5 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.55] text-ink-secondary">
            Banks and fintechs use Rekord to automate underwriting, onboard
            customers faster, and catch more fraud in one simple, intelligent
            platform.
          </p>

          <div className="hero-in mt-8 flex justify-center">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-[6px] bg-accent px-6 py-3 text-[14.5px] font-medium text-white hover:bg-accent-hover transition-colors"
            >
              <Plus className="h-4 w-4" />
              Request Demo
            </a>
          </div>
        </div>

        <div className="hero-rive relative mt-10 sm:mt-14 w-full border-t-[0.5px] border-border bg-background">
          <div className="hidden sm:block w-full aspect-[1280/540]">
            <RiveCanvas
              src="/assets/hero.riv"
              stateMachines="State Machine 1"
              fit="cover"
              ariaLabel="Rekord intelligent decision platform flow"
            />
          </div>
          <div className="sm:hidden w-full aspect-[4/3]">
            <RiveCanvas
              src="/assets/hero-sm.riv"
              stateMachines="State Machine 1"
              fit="contain"
              ariaLabel="Rekord intelligent decision platform flow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
