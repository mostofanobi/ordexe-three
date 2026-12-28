"use client";

import React from "react";
import { Plus } from "lucide-react";
import { RiveCanvas } from "./RiveCanvas";

export function Footer() {
  return (
    <div id="footer" className="bg-background">
      <section id="demo">
        <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-border relative overflow-hidden min-h-[380px] sm:min-h-[420px] flex items-center justify-center bg-background">
          <div className="pointer-events-none absolute inset-0 opacity-65">
            <RiveCanvas
              src="/assets/cta.riv"
              stateMachines="State Machine 1"
              fit="cover"
            />
          </div>

          <div className="relative z-10 max-w-2xl px-6 py-20 text-center">
            <h2 className="text-[32px] sm:text-[46px] font-normal leading-[1.08] tracking-[-0.03em] text-foreground">
              Start building better decisions today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] sm:text-[17px] leading-[1.55] text-ink-secondary">
              See how Rekord helps credit and risk leaders run their most critical decisions with confidence
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="mailto:contact@rekordsoftware.com"
                className="inline-flex items-center gap-2 rounded-[6px] bg-accent px-6 py-3 text-[14.5px] font-medium text-white hover:bg-accent-hover transition-colors shadow-sm"
              >
                <Plus className="h-4 w-4" />
                Request Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full bg-accent text-white">
        <div className="mx-auto max-w-[1280px] border-x-[0.5px] border-white/20 px-6 sm:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo.svg"
                alt="Rekord"
                width={88}
                height={22}
                className="h-[22px] w-auto block brightness-0 invert"
              />
              <p className="mt-4 max-w-xs text-[14px] leading-[1.6] text-white/80">
                The AI-native platform to design, scale and monitor intelligent decision flows across underwriting &amp; onboarding.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-[13.5px]">
              <div>
                <p className="font-medium text-white">Company</p>
                <ul className="mt-3.5 space-y-2.5 text-white/80">
                  <li><a href="#top" className="hover:text-white transition-colors">Home</a></li>
                  <li><a href="#benefits" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#footer" className="hover:text-white transition-colors">Blog</a></li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-white">Product</p>
                <ul className="mt-3.5 space-y-2.5 text-white/80">
                  <li><a href="#product" className="hover:text-white transition-colors">Unified data view</a></li>
                  <li><a href="#product" className="hover:text-white transition-colors">Workflow orchestration</a></li>
                  <li><a href="#product" className="hover:text-white transition-colors">Case Management</a></li>
                  <li><a href="#product" className="hover:text-white transition-colors">Policy engine</a></li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-white">Solutions</p>
                <ul className="mt-3.5 space-y-2.5 text-white/80">
                  <li><a href="#use-cases" className="hover:text-white transition-colors">Credit underwriting</a></li>
                  <li><a href="#use-cases" className="hover:text-white transition-colors">Onboarding</a></li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-white">Contact</p>
                <ul className="mt-3.5 space-y-2.5 text-white/80">
                  <li className="leading-[1.5]">
                    5 Harcourt Road, St Kevin&apos;s, Dublin, D02 FW64, Ireland
                  </li>
                  <li>
                    <a
                      href="mailto:contact@rekordsoftware.com"
                      className="text-white hover:underline underline-offset-4"
                    >
                      contact@rekordsoftware.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-[0.5px] border-white/20 pt-6 text-[12.5px] text-white/75">
            <p>© 2026 REKORD Software LIMITED trading as Rekord. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#footer" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
              <a href="#footer" className="hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
