"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Is Ordexe free?",
    a: "Yes. The Basic plan is free forever and needs no card. Paid plans raise the limits on orders and product images, and add features such as connecting your own domain. See Pricing for details.",
  },
  {
    q: "How do my customers place an order?",
    a: "They open your store link, add products to their bag and check out with their name and phone number. No app or account is needed. The order is saved in your dashboard and sent to your WhatsApp.",
  },
  {
    q: "Do my customers need WhatsApp?",
    a: "It helps, but it isn't required. Every order is saved in your dashboard the moment the customer checks out. Customers with WhatsApp then tap once to send you the order details, and you can reply to confirm.",
  },
  {
    q: "Do you take a commission on my sales?",
    a: "No. Ordexe charges no commission or transaction fees. Your customers pay you cash on delivery.",
  },
  {
    q: "Can I use my own domain?",
    a: "Every store gets a free address at yourstore.ordexe.app. On the Pro plan you can also connect a domain you own, such as www.yourshop.com.",
  },
  {
    q: "What happens when I reach 30 orders on Basic?",
    a: "Your shoppers can still order: nothing is turned away. But the orders after the 30th, in each 30-day period (counted from the day your plan started), are locked: you see that they are there and their total, and they open when you upgrade to Pro.",
  },
  {
    q: "Can my staff help manage the store?",
    a: "Yes, on the Growth plan. Invite staff from your store settings. Basic and Pro are for you alone, and Growth has no limit on staff accounts.",
  },
];

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="sm:px-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-x-[0.5px] border-border bg-background">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left heading column */}
          <div className="lg:col-span-4 px-6 sm:px-10 py-16 lg:py-20 lg:border-r-[0.5px] border-b-[0.5px] lg:border-b-0 border-border">
            <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              FAQ
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.028em] text-foreground">
              Common Questions
            </h2>
          </div>

          {/* Right accordion list */}
          <div className="faq-list lg:col-span-8 divide-y-[0.5px] divide-border">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`faq-row transition-colors duration-200 ${isOpen ? "bg-surface-subtle" : "bg-transparent"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="group flex w-full items-center justify-between gap-6 px-6 sm:px-10 py-6 text-left hover:bg-surface-subtle cursor-pointer"
                  >
                    <span className="font-display text-[17px] sm:text-[18.5px] font-normal leading-[1.35] text-foreground">
                      {item.q}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ease-in-out ${
                        isOpen
                          ? "rotate-180 text-foreground"
                          : "text-ink-muted group-hover:text-foreground"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3.5 6 8 10.5 12.5 6" />
                    </svg>
                  </button>
                  <div
                    id={`faq-panel-${idx}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-6 sm:px-10 pb-6 pr-16 max-w-2xl text-[15px] leading-[1.65] text-ink-secondary">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
