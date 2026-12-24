import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agents } from "@/config/site";
import { AgentCard } from "@/components/agents/agent-card";
import { formatCount, formatSeconds } from "@/lib/cn";
import { MotionRoot } from "@/components/motion-root";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return agents.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) return {};
  return { title: `${agent.name} agent`, description: agent.summary };
}

const permissionText = {
  read: "Can read",
  draft: "Can draft, a person sends",
  write: "Can write",
} as const;

export default async function AgentPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) notFound();

  const related = agent.handsTo.map((s) => agents.find((a) => a.slug === s)).filter((a) => a !== undefined);
  const more = related.length ? related : agents.filter((a) => a.team === agent.team && a.slug !== agent.slug).slice(0, 3);
  const total = agent.sample.steps.reduce((sum, s) => sum + s.seconds, 0);

  return (
    <>
      <section aria-labelledby="agent-title" className="pt-[calc(var(--header-h)+var(--space-l))] pb-(--space-2xl)">
        <div className="shell">
          <Link href="/agents" className="link-quiet inline-flex items-center gap-1.5 font-semibold text-muted hover:text-ink">
            <span aria-hidden="true">&larr;</span> All agents
          </Link>

          <div className="mt-(--space-l) grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="chip">{agent.team}</span>
              <h1 id="agent-title" className="hero-title mt-5">
                {agent.name}
              </h1>
              <p className="mt-6 max-w-[48ch] text-intro leading-[1.42]">{agent.summary}</p>
              <p className="mt-4 max-w-[60ch] text-muted">{agent.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/sign-in" className="btn btn-primary">
                  Add to your crew <span aria-hidden="true" className="btn-arrow">&rarr;</span>
                </Link>
                <Link href="/#run" className="btn btn-quiet">
                  See a full run
                </Link>
              </div>
            </div>

            <dl className="grid content-start gap-3 sm:grid-cols-3 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
              <div className="rounded-panel bg-surface p-5">
                <dt className="text-caption text-muted">Median time per step</dt>
                <dd className="mt-1 font-heading text-[2rem] leading-none font-normal tracking-[-0.015em]">{agent.medianTime}</dd>
              </div>
              <div className="rounded-panel bg-surface p-5">
                <dt className="text-caption text-muted">Runs a week, sample team</dt>
                <dd className="mt-1 font-heading text-[2rem] leading-none font-normal tracking-[-0.015em]">{formatCount(agent.runsPerWeek)}</dd>
              </div>
              <div className="rounded-panel bg-accent-wash p-5">
                <dt className="flex items-center gap-1.5 text-caption font-semibold text-accent-text">
                  Where a person signs off
                </dt>
                <dd className="mt-2 font-semibold">{agent.signOff}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="tools-title" className="bg-surface py-(--space-2xl)">
        <div className="shell grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="tools-title" className="text-[clamp(1.75rem,1.2rem+1.9vw,2.75rem)] leading-[1.05]">
              What it may touch
            </h2>
            <ul role="list" className="mt-6 grid gap-2">
              {agent.tools.map((t) => (
                <li key={t.name} className="flex items-center justify-between gap-4 rounded-panel bg-bg px-4 py-3.5">
                  <span className="font-semibold">{t.name}</span>
                  <span className={t.permission === "read" ? "text-caption text-muted" : "text-caption font-semibold"}>
                    {permissionText[t.permission]}
                  </span>
                </li>
              ))}
            </ul>
            <h2 className="mt-(--space-xl) text-[clamp(1.75rem,1.2rem+1.9vw,2.75rem)] leading-[1.05]">Limits it keeps</h2>
            <ul role="list" className="mt-6 grid gap-3">
              {agent.guardrails.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-[0.6em] text-accent-text size-1.5 shrink-0 rounded-[1px] bg-current" />
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="text-[clamp(1.75rem,1.2rem+1.9vw,2.75rem)] leading-[1.05]">A sample run</h2>
            <div className="ui ui-panel mt-6 p-5 sm:p-6">
              <p className="rounded-panel bg-surface p-4 text-[1.0625rem]">&ldquo;{agent.sample.request}&rdquo;</p>
              <ol className="thread-list mt-5 grid gap-1">
                {agent.sample.steps.map((s, i) => (
                  <li key={i} className="py-2.5 pr-1" style={{ "--knot": "var(--ink)" } as React.CSSProperties}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p>
                        <span className="agent-tag mr-2">{s.agent}</span>
                        {s.action}
                      </p>
                      <span className="ui-time shrink-0 text-muted">{formatSeconds(s.seconds)}</span>
                    </div>
                    {s.tool ? <p className="ui-mono mt-1 text-muted">{s.tool}</p> : null}
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-panel bg-surface p-4">
                <span className="mr-2 font-semibold">Outcome:</span>
                {agent.sample.outcome}
              </p>
              <p className="mt-4 text-caption text-muted">
                {formatSeconds(total)} of agent time. Sample run.
              </p>
            </div>
          </div>
        </div>
      </section>

      {more.length ? (
        <section aria-labelledby="more-title" className="band">
          <div className="shell">
            <h2 id="more-title" className="section-title">
              {related.length ? "It hands work to" : `More ${agent.team.toLowerCase()} agents`}
            </h2>
            <ul role="list" className="mt-(--space-l) grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((a) => (
                <li key={a.slug}>
                  <AgentCard agent={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <MotionRoot />
    </>
  );
}
