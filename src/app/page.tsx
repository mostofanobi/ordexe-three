import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Benefits } from "@/components/Benefits";
import { UseCases } from "@/components/UseCases";
import { Product } from "@/components/Product";
import { Faq } from "@/components/Faq";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";
import { SectionGap } from "@/components/SectionGap";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <SectionGap />
      <Metrics />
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
      <Footer />
    </main>
  );
}
