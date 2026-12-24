import { faq } from "@/config/site";
import { Hero } from "@/components/hero/hero";
import { Proof } from "@/components/home/proof";
import { LogoStrip } from "@/components/home/logo-strip";
import { DemoSection } from "@/components/home/demo-section";
import { Features } from "@/components/home/features";
import { HowItWorks } from "@/components/home/how-it-works";
import { Integrations } from "@/components/home/integrations";
import { Testimonials } from "@/components/home/testimonials";
import { PricingTeaser } from "@/components/home/pricing-teaser";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Proof />
      <LogoStrip />
      <DemoSection />
      <Features />
      <HowItWorks />
      <Integrations />
      <Testimonials />
      <PricingTeaser />
      <Faq title={faq.title} items={faq.items} />
      <Cta />
    </>
  );
}
