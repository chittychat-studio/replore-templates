import Link from "next/link";
import type { Agent } from "@/config/types";
import { formatCount } from "@/lib/cn";

const permissionLabel = { read: "Reads", draft: "Drafts", write: "Writes" } as const;

/** An agent in the library: the whole card is one link; tools show what it may touch. */
export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <article className="group relative flex h-full flex-col rounded-panel bg-surface p-6 transition-colors duration-200 hover:bg-surface-2">
      <div className="flex items-center justify-between gap-3">
        <span className="chip bg-bg">{agent.team}</span>
        <span className="text-caption text-muted">{formatCount(agent.runsPerWeek)} runs a week</span>
      </div>
      <h3 className="mt-6 text-[1.625rem] leading-[1.1]">
        <Link href={`/agents/${agent.slug}`} className="no-underline after:absolute after:inset-0 after:rounded-panel">
          {agent.name}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{agent.summary}</p>
      <ul role="list" className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Tools">
        {agent.tools.map((t) => (
          <li key={t.name} className="chip bg-bg font-medium">
            <span>
              {t.name}
              <span className="text-muted">: {permissionLabel[t.permission].toLowerCase()}</span>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
