import { Benefits } from "@/components/Benefits";
import { CepStrip } from "@/components/CepStrip";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Marquee } from "@/components/Marquee";
import { Pricing } from "@/components/Pricing";
import { Structure } from "@/components/Structure";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CepStrip />
        <Marquee />
        <Benefits />
        <Pricing />
        <HowItWorks />
        <Structure />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
