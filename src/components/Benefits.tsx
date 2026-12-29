"use client";

import { LiniqoFigure } from "./LiniqoFigure";

const BENEFITS = [
  {
    id: "checkout-counter",
    title: "Orders straight to WhatsApp.",
    desc: "Shoppers check out on your store and the order arrives in your WhatsApp with the items, total and customer details, ready to confirm. Every order is also saved in your dashboard.",
  },
  {
    id: "parcels",
    title: "Your catalog, organized.",
    desc: "Add products with photos, variants, prices and stock, group them into categories, and import or export your catalog as CSV.",
  },
  {
    id: "budget-envelopes",
    title: "Discounts and delivery your way.",
    desc: "Create coupon codes, automatic order value discounts and free delivery offers, and set delivery options with their own fees.",
  },
  {
    id: "attribution-paths",
    title: "Your store, your domain.",
    desc: "Every store gets its own address at yourstore.ordexe.app. Customize the banner, sections and menu on any plan, and connect a domain you own on Pro.",
  },
];

const ROWS = [BENEFITS.slice(0, 2), BENEFITS.slice(2, 4)];

export function Benefits() {
  return (
    <section id="benefits" className="sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background">
        <div className="px-6 sm:px-10 pt-20 pb-14 border-b-[0.5px] border-border">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Benefits
          </span>
          <h2 className="mt-4 max-w-[700px] text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
            Everything you need to sell online.
          </h2>
          <p className="mt-3 max-w-[560px] text-[16px] leading-[1.55] text-ink-secondary">
            Ordexe handles the store, catalog, and checkout so you can focus on
            your customers and orders.
          </p>
        </div>

        <div className="benefits-matrix">
          {ROWS.map(([left, right], rowIdx) => (
            <div
              key={rowIdx}
              className={`benefit-row grid grid-cols-1 md:grid-cols-2 ${
                rowIdx === 0 ? "border-b-[0.5px] border-border" : ""
              }`}
            >
              {/* Left illustration */}
              <div className="order-1 md:order-1 w-full illustration-grid border-b-[0.5px] md:border-r-[0.5px] border-border overflow-hidden flex items-center justify-center">
                <div className="w-full scale-[1.14] origin-center">
                  <LiniqoFigure
                    id={left.id}
                    label={left.title}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Left copy */}
              <div className="order-2 md:order-3 p-6 sm:p-8 bg-background border-b-[0.5px] md:border-b-0 md:border-r-[0.5px] border-border">
                <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-foreground">
                  {left.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                  {left.desc}
                </p>
              </div>

              {/* Right illustration */}
              <div className="order-3 md:order-2 w-full illustration-grid border-b-[0.5px] border-border overflow-hidden flex items-center justify-center">
                <div className="w-full scale-[1.14] origin-center">
                  <LiniqoFigure
                    id={right.id}
                    label={right.title}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Right copy */}
              <div className="order-4 md:order-4 p-6 sm:p-8 bg-background">
                <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-foreground">
                  {right.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                  {right.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
