"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { RiveCanvas } from "./RiveCanvas";

export function Hero() {
  return (
    <section id="top" className="bg-background">
      <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h1 className="hero-in text-4xl sm:text-5xl lg:text-6xl font-light">
            Launch a beautiful, mobile-friendly online store in minutes.
          </h1>

          <p className="hero-in mx-auto mt-5 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.55] text-ink-secondary">
            Easily manage your entire product catalog and receive customer
            orders directly in your WhatsApp inbox — without paying any
            commissions or transaction fees.
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://ordexe.app/signin"
              className="btn-primary group px-7 py-3.5 text-[15px]"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#product"
              className="btn-secondary px-7 py-3.5 text-[15px]"
            >
              Keep exploring
            </a>
          </div>
        </div>

        <div className="hero-rive relative mt-10 sm:mt-14 w-full border-t-[0.5px] border-border bg-background">
          <div className="hidden sm:block w-full aspect-[1280/540]">
            <RiveCanvas
              src="/assets/hero.riv"
              stateMachines="State Machine 1"
              fit="cover"
              ariaLabel="Ordexe WhatsApp online store flow"
            />
          </div>
          <div className="sm:hidden w-full aspect-[4/3]">
            <RiveCanvas
              src="/assets/hero-sm.riv"
              stateMachines="State Machine 1"
              fit="contain"
              ariaLabel="Ordexe WhatsApp online store flow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
