import { faqs } from "@/config/site";
import { Hero } from "@/components/hero/hero";
import { Proof } from "@/components/home/proof";
import { RunDemo } from "@/components/home/run-demo";
import { Crew } from "@/components/home/crew";
import { HowItWorks } from "@/components/home/how-it-works";
import { Guardrails } from "@/components/home/guardrails";
import { Integrations } from "@/components/home/integrations";
import { Testimonials } from "@/components/home/testimonials";
import { PricingTeaser } from "@/components/home/pricing-teaser";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";
import { MotionRoot } from "@/components/motion-root";

/*
  The argument, in order: what it is (hero, the crew at work); that it works (figures); see it
  yourself (run a task); who does the work (the roster); how you set it up (pinned story); why
  it is safe (guardrails); what it connects to; who says so; what it costs; what people ask.
*/
export default function HomePage() {
  return (
    <>
      <Hero />
      <Proof />
      <RunDemo />
      <Crew />
      <HowItWorks />
      <Guardrails />
      <Integrations />
      <Testimonials />
      <PricingTeaser />
      <Faq title={faqs.title} items={faqs.items} />
      <Cta />
      <MotionRoot />
    </>
  );
}
