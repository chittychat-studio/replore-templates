import type { Metadata } from "next";
import { agentsPage } from "@/config/site";
import { AgentLibrary } from "@/components/agents/agent-library";
import { Cta } from "@/components/home/cta";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  title: "Agents",
  description: agentsPage.lead,
};

export default function AgentsPage() {
  return (
    <>
      <section aria-labelledby="agents-title" className="pt-[calc(var(--header-h)+var(--space-xl))] pb-(--space-2xl)">
        <div className="shell">
          <h1 id="agents-title" className="hero-title max-w-[14ch]">
            {agentsPage.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-intro leading-[1.42] text-muted">{agentsPage.lead}</p>
          <div className="mt-(--space-xl)">
            <AgentLibrary />
          </div>
        </div>
      </section>
      <Cta />
      <MotionRoot />
    </>
  );
}
