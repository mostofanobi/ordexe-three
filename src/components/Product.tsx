"use client";

import { LiniqoFigure } from "./LiniqoFigure";

const FEATURES = [
  {
    id: "accordion-panels",
    title: "Unified storefront view.",
    desc: "Manage your products, pages, categories, and orders from one clean dashboard built for speed on mobile and desktop.",
  },
  {
    id: "etl-pipeline",
    title: "Instant order routing.",
    desc: "Every checkout flows straight to your dashboard and WhatsApp inbox with items, delivery charges, and customer details ready.",
  },
  {
    id: "toggles",
    title: "Flexible store controls.",
    desc: "Toggle discounts, delivery zones, custom branding, and staff permissions with zero engineering or plugin headaches.",
  },
  {
    id: "cart-abandon",
    title: "Frictionless checkout.",
    desc: "Customers add items to their bag and order in seconds with just their name and phone number — no app or account required.",
  },
];

const ROWS = [FEATURES.slice(0, 2), FEATURES.slice(2, 4)];

export function Product() {
  return (
    <section id="product" className="sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background">
        <div className="px-6 sm:px-10 pt-20 pb-14 border-b-[0.5px] border-border">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Product
          </span>
          <h2 className="mt-4 max-w-[740px] text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
            Powerful building blocks to run your online store
          </h2>
        </div>

        <div className="feat-grid">
          {ROWS.map(([left, right], rowIdx) => (
            <div
              key={rowIdx}
              className={`feat-row grid grid-cols-1 md:grid-cols-2 ${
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
