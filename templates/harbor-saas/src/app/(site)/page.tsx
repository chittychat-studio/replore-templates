import { Hero } from "@/components/hero/hero";
import { Cta, Customers, Faq, Features, How, Integrations, Product, Proof, Testimonials } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Customers />
      <Proof />
      <Product />
      <Features />
      <How />
      <Integrations />
      <Testimonials />
      <Faq />
      <Cta />
    </>
  );
}
