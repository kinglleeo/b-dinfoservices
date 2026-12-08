import { CtaBanner } from "@/components/cta-banner";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { QuoteModal } from "@/components/quote-modal";
import { TechHighlight } from "@/components/tech-highlight";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <TechHighlight />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
      <QuoteModal />
    </>
  );
}
