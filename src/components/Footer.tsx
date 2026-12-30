"use client";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section id="demo" className="sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border relative overflow-hidden min-h-[380px] sm:min-h-[420px] flex items-center justify-center illustration-grid">
        <div className="relative z-10 max-w-2xl px-6 py-20 text-center">
          <h2 className="text-[32px] sm:text-[46px] font-normal leading-[1.08] tracking-[-0.03em] text-foreground">
            Ready to launch your store?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] sm:text-[17px] leading-[1.55] text-ink-secondary">
            Create your store, share the link with your customers, and receive
            every order in your WhatsApp inbox.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://ordexe.app/signin"
              className="btn-primary group px-7 py-3.5 text-[15px]"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://ordexe.app/contact"
              className="btn-secondary px-7 py-3.5 text-[15px]"
            >
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-0 md:sticky md:bottom-0 w-full bg-accent dark:bg-[#163464] text-white sm:px-6 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-white/20 px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[24px] leading-none tracking-[-0.02em] text-white">
              Ordexe
            </p>
            <p className="mt-4 max-w-xs text-[14px] leading-[1.6] text-white/80">
              Launch your online store, take orders on WhatsApp, and manage
              every order from one place.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13.5px]">
            <div>
              <p className="font-medium text-white">Product</p>
              <ul className="mt-3.5 space-y-2.5 text-white/80">
                <li>
                  <a
                    href="#benefits"
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="https://ordexe.app/pricing#compare-plans"
                    className="hover:text-white transition-colors"
                  >
                    Compare plans
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-white">Account</p>
              <ul className="mt-3.5 space-y-2.5 text-white/80">
                <li>
                  <a
                    href="https://ordexe.app/signin"
                    className="hover:text-white transition-colors"
                  >
                    Sign in
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-white">Support</p>
              <ul className="mt-3.5 space-y-2.5 text-white/80">
                <li>
                  <a
                    href="https://ordexe.app/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact us
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:support@ordexe.app"
                    className="text-white hover:underline underline-offset-4"
                  >
                    support@ordexe.app
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-[0.5px] border-white/20 pt-6 text-[12.5px] text-white/75">
          <p>© 2026 Ordexe. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="https://ordexe.app/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy
            </a>
            <a
              href="https://ordexe.app/terms"
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
            <a
              href="https://ordexe.app/refund"
              className="hover:text-white transition-colors"
            >
              Refund Policy
            </a>
            <a
              href="https://ordexe.app/security"
              className="hover:text-white transition-colors"
            >
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
