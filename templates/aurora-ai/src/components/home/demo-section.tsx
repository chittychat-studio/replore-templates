import { demo } from "@/config/site";
import { AskDemo } from "./ask-demo";

export function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="section pt-0">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="demo-title" data-reveal className="lg:col-span-6">
            {demo.title}
          </h2>
          <p data-reveal className="text-intro leading-[1.4] lg:col-span-5 lg:col-start-8">
            {demo.lead}
          </p>
        </div>
        <div data-reveal="scale" className="mt-(--space-xl)">
          <AskDemo />
        </div>
      </div>
    </section>
  );
}
