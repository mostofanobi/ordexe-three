import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Benefits } from "@/components/Benefits";
import { UseCases } from "@/components/UseCases";
import { Product } from "@/components/Product";
import { Faq } from "@/components/Faq";
import { Pricing } from "@/components/Pricing";
import { Cta, Footer } from "@/components/Footer";
import { SectionGap } from "@/components/SectionGap";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative z-10 bg-background border-b-[0.5px] border-border shadow-[0_24px_48px_-24px_rgba(16,24,40,0.18)]">
        <Header />
        <Hero />
        <SectionGap />
        <Metrics />
        <SectionGap />
        <WhatWeDo />
        <SectionGap />
        <Benefits />
        <SectionGap />
        <UseCases />
        <SectionGap />
        <Product />
        <SectionGap />
        <Pricing />
        <SectionGap />
        <Faq />
        <SectionGap />
        <Cta />
      </div>
      <Footer />
    </main>
  );
}
