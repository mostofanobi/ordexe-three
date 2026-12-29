import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="bg-background">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light">
            Launch a beautiful, mobile-friendly online store in minutes.
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.55] text-ink-secondary">
            Easily manage your entire product catalog and receive customer
            orders directly in your WhatsApp inbox — without paying any
            commissions or transaction fees.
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
              href="#how-it-works"
              className="btn-secondary px-7 py-3.5 text-[15px]"
            >
              Keep exploring
            </a>
          </div>
        </div>

        {/* Reserved hero illustration space */}
        <div className="relative mt-10 sm:mt-14 w-full border-t-[0.5px] border-border illustration-grid aspect-[4/3] sm:aspect-[1280/540]" />
      </div>
    </section>
  );
}
