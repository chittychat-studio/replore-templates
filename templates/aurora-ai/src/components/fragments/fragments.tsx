/*
  Product fragments: small, static pieces of the Aurora app drawn in HTML and CSS, used as the
  pictures for features, the how-it-works story and the changelog. They are real interface
  states with sample data that adds up, not grey bars. Each root carries data-ui, so it keeps the
  app's own quiet lines and chips. All data here is sample content.
*/
import { Alert, Check, Doc, Lock, SourceIcon } from "@/components/ui/icons";
import { Mark } from "@/components/ui/logo";
import { cn } from "@/lib/cn";

function Frame({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  return (
    <div data-ui role="img" aria-label={label} className={cn("ui ui-panel select-none p-4 sm:p-5", className)}>
      {/* role="img" with a label: screen readers hear one sentence, not every chip. */}
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

function Cite({ n, active = false }: { n: number; active?: boolean }) {
  return (
    <span className="cite" data-active={active ? "" : undefined}>
      {n}
    </span>
  );
}

function Avatar({ initials, tone = "surface" }: { initials: string; tone?: "surface" | "accent" | "ink" }) {
  return (
    <span
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-full text-[0.6875rem] font-semibold",
        tone === "surface" && "bg-surface-2 text-ink",
        tone === "accent" && "bg-accent text-accent-ink",
        tone === "ink" && "bg-ink text-bg",
      )}
    >
      {initials}
    </span>
  );
}

function AuroraAvatar() {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-bg">
      <Mark className="h-2.5 w-auto" dotColor="currentColor" />
    </span>
  );
}

/** An answer with citations; the second citation is open, showing its passage. */
export function CitationFragment({ className }: { className?: string }) {
  return (
    <Frame
      className={className}
      label="An Aurora answer with two numbered citations. The second is open and shows the highlighted passage from page 6 of the pricing memo."
    >
      <div className="flex items-center gap-2.5">
        <AuroraAvatar />
        <span className="font-semibold">Aurora</span>
        <span className="ui-muted">answered from 2 sources</span>
      </div>
      <p className="mt-3 text-[0.9375rem] leading-relaxed">
        Annual plans get two months free <Cite n={1} />, which replaces the 25% discount discussed in July <Cite n={2} active />.
      </p>
      <div className="mt-4 rounded-xl bg-surface p-3.5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 font-medium">
            <Doc size={16} className="shrink-0" />
            <span className="truncate">Pricing memo v4.docx</span>
          </span>
          <span className="ui-muted shrink-0">Page 6</span>
        </div>
        <p className="mt-2 leading-relaxed ui-muted">
          Decision: annual plans get two months free. This{" "}
          <mark className="passage-mark text-ink">replaces the 25% discount discussed in July</mark>, which finance could not
          support past year one.
        </p>
      </div>
    </Frame>
  );
}

const files = [
  { icon: "pdf" as const, name: "Board pack, October.pdf", meta: "64 pages", status: "Read" },
  { icon: "sheet" as const, name: "Churn by cohort.xlsx", meta: "6 tabs", status: "Read" },
  { icon: "mic" as const, name: "Weekly sync, 14 Oct", meta: "48 min transcript", status: "Read" },
  { icon: "wiki" as const, name: "Onboarding playbook", meta: "Wiki, 22 pages", status: "62%" },
];

/** A source list with read states, one file still being read. */
export function FilesFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="A list of four sources: a PDF, a spreadsheet and a meeting transcript are read; a wiki is 62 percent read.">
      <ul className="grid gap-1">
        {files.map((f) => (
          <li key={f.name} className="flex items-center gap-3 rounded-lg px-2 py-2 odd:bg-surface">
            <SourceIcon name={f.icon} size={18} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{f.name}</span>
              <span className="block ui-muted text-[0.8125rem]">{f.meta}</span>
            </span>
            {f.status === "Read" ? (
              <span className="flex shrink-0 items-center gap-1 text-accent-text">
                <Check size={15} /> Read
              </span>
            ) : (
              <span className="flex w-20 shrink-0 flex-col items-end gap-1">
                <span className="ui-muted">Reading {f.status}</span>
                <span className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
                  <span className="block h-full w-[62%] rounded-full bg-accent" />
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** The not-found answer. */
export function UnknownFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="Asked about the refund policy in Germany, Aurora answers that it could not find it in three sources and suggests adding the terms of service.">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-surface-2 px-3.5 py-2">What is our refund policy in Germany?</div>
      <div className="mt-3 rounded-xl bg-surface p-3.5">
        <div className="flex items-center gap-2 font-semibold">
          <Alert size={16} className="text-accent-text" />
          Not found in your sources
        </div>
        <p className="mt-1.5 ui-muted leading-relaxed">Searched 3 sources. The pricing memo covers discounts, but not refunds.</p>
        <p className="mt-2 leading-relaxed">Try adding your terms of service, or ask in the Legal workspace.</p>
      </div>
    </Frame>
  );
}

/** Who gets answers from a restricted file. */
export function PermissionsFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="A board pack is restricted to the finance group. Ingrid, in finance, gets answers from it; Marcus does not.">
      <div className="flex items-center gap-2.5">
        <Lock size={16} className="shrink-0" />
        <span className="min-w-0 truncate font-medium">Board pack, October.pdf</span>
        <span className="ml-auto shrink-0 rounded-full bg-surface px-2 py-0.5 text-[0.75rem] font-medium">Finance only</span>
      </div>
      <ul className="mt-3 grid gap-2">
        <li className="flex items-center gap-2.5 rounded-lg bg-surface px-2.5 py-2">
          <Avatar initials="IS" tone="accent" />
          <span className="min-w-0 flex-1 truncate">Ingrid Solberg</span>
          <span className="flex shrink-0 items-center gap-1 text-accent-text">
            <Check size={14} /> Included
          </span>
        </li>
        <li className="flex items-center gap-2.5 rounded-lg px-2.5 py-2">
          <Avatar initials="MA" />
          <span className="min-w-0 flex-1 truncate">Marcus Adeyemi</span>
          <span className="shrink-0 ui-muted">Skipped</span>
        </li>
      </ul>
    </Frame>
  );
}

/** Two sources that disagree, with dates. */
export function ContradictionFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="Two sources disagree about trial length: a July pricing memo says 30 days, an October help page says 14 days.">
      <p className="flex items-center gap-2 font-semibold">
        <span className="size-2 rounded-full bg-accent" />
        These sources disagree
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-surface p-3">
          <p className="ui-muted text-[0.8125rem]">Pricing memo v3, 12 Jul</p>
          <p className="mt-1.5 font-medium leading-snug">The trial lasts 30 days.</p>
        </div>
        <div className="rounded-xl bg-surface p-3 shadow-[inset_0_0_0_1.5px_var(--accent)]">
          <p className="ui-muted text-[0.8125rem]">Help centre, 3 Oct</p>
          <p className="mt-1.5 font-medium leading-snug">The trial lasts 14 days.</p>
        </div>
      </div>
      <p className="mt-2.5 ui-muted text-[0.8125rem]">Newer source marked as current by an admin.</p>
    </Frame>
  );
}

/** Asking from team chat. */
export function ChatFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="In a team chat channel, Priya asks Aurora how many trial accounts opened a permissions ticket. Aurora replies 9 of 14, with one citation.">
      <p className="ui-muted text-[0.8125rem]"># growth-research</p>
      <div className="mt-2.5 flex gap-2.5">
        <Avatar initials="PR" />
        <div className="min-w-0">
          <p>
            <span className="font-semibold">Priya</span> <span className="ui-muted text-[0.8125rem]">10:42</span>
          </p>
          <p className="leading-relaxed">@Aurora how many lost trials opened a permissions ticket?</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2.5">
        <AuroraAvatar />
        <div className="min-w-0">
          <p>
            <span className="font-semibold">Aurora</span> <span className="ui-muted text-[0.8125rem]">10:42</span>
          </p>
          <p className="leading-relaxed">
            9 of the 14 trial accounts that did not convert <Cite n={1} />
          </p>
        </div>
      </div>
    </Frame>
  );
}

const connections = [
  { icon: "drive" as const, name: "Cloud drive", detail: "Research, Strategy, Board", on: true },
  { icon: "wiki" as const, name: "Team wiki", detail: "Product space", on: true },
  { icon: "mail" as const, name: "Shared inbox", detail: "research@", on: true },
  { icon: "chat" as const, name: "Team chat", detail: "Not connected", on: false },
];

/** Step 1 of the story: choosing sources. */
export function ConnectFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="The connect screen: a cloud drive, a team wiki and a shared inbox are connected read-only; team chat is not connected yet.">
      <p className="font-semibold">Sources</p>
      <p className="ui-muted">Read-only. Aurora never edits or moves a file.</p>
      <ul className="mt-3 grid gap-1.5">
        {connections.map((c) => (
          <li key={c.name} className="flex items-center gap-3 rounded-lg bg-surface px-3 py-2.5">
            <SourceIcon name={c.icon} size={18} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{c.name}</span>
              <span className="block truncate ui-muted text-[0.8125rem]">{c.detail}</span>
            </span>
            <span
              className={cn(
                "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                c.on ? "bg-accent" : "bg-surface-2 shadow-[inset_0_0_0_1px_var(--line-strong)]",
              )}
            >
              <span className={cn("absolute top-0.5 size-4 rounded-full", c.on ? "left-[18px] bg-accent-ink" : "left-0.5 bg-bg")} />
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const reading = [
  { icon: "drive" as const, name: "Cloud drive", done: 812, total: 812 },
  { icon: "wiki" as const, name: "Team wiki", done: 301, total: 344 },
  { icon: "mail" as const, name: "Shared inbox", done: 87, total: 128 },
];

/** Step 2 of the story: indexing progress. Counts add up to the headline figure. */
export function ReadingFragment({ className }: { className?: string }) {
  const done = reading.reduce((s, r) => s + r.done, 0);
  const total = reading.reduce((s, r) => s + r.total, 0);
  return (
    <Frame className={className} label={`Aurora has read ${done.toLocaleString("en-GB")} of ${total.toLocaleString("en-GB")} files across three sources.`}>
      <p className="ui-muted">Reading your sources</p>
      <p className="mt-1 font-heading text-[2rem] leading-none font-semibold tracking-[-0.03em]">
        {done.toLocaleString("en-GB")} <span className="ui-muted text-[1rem] font-normal tracking-normal">of {total.toLocaleString("en-GB")} files</span>
      </p>
      <ul className="mt-4 grid gap-3">
        {reading.map((r) => (
          <li key={r.name}>
            <div className="flex items-center gap-2.5">
              <SourceIcon name={r.icon} size={16} />
              <span className="flex-1 font-medium">{r.name}</span>
              <span className="ui-muted">
                {r.done.toLocaleString("en-GB")} / {r.total.toLocaleString("en-GB")}
              </span>
            </div>
            <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-surface">
              <span className="block h-full rounded-full bg-accent" style={{ width: `${(r.done / r.total) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-1.5 ui-muted">
        <Lock size={14} /> Stored in EU (Frankfurt). Never used for training.
      </p>
    </Frame>
  );
}

/** Step 3 of the story: a question and its checked answer. */
export function AskFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="A question about trial drop-off answered with three citations, one open on page 14 of the customer interviews.">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-surface-2 px-3.5 py-2">Why do teams leave after the trial?</div>
      <div className="mt-3 flex gap-2.5">
        <AuroraAvatar />
        <p className="leading-relaxed">
          Setup time, not price <Cite n={1} active /> <Cite n={2} />. The pricing memo assumes the opposite <Cite n={3} />.
        </p>
      </div>
      <div className="mt-3 rounded-xl bg-surface p-3.5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 font-medium">
            <Doc size={16} className="shrink-0" />
            <span className="truncate">Customer interviews, Q3.pdf</span>
          </span>
          <span className="ui-muted shrink-0">Page 14</span>
        </div>
        <p className="mt-2 leading-relaxed ui-muted">
          It took our IT team <mark className="passage-mark text-ink">a day and a half to connect the shared drive</mark>.
        </p>
      </div>
    </Frame>
  );
}

/** Changelog 2.7: a shared thread. */
export function ThreadFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="A shared answer thread: Ingrid shares an answer with Marcus, who asks a follow-up that keeps the same sources.">
      <div className="flex items-center gap-2">
        <span className="font-semibold">Trial drop-off</span>
        <span className="ui-muted">shared with 3 people</span>
      </div>
      <div className="mt-3 flex gap-2.5">
        <Avatar initials="IS" tone="accent" />
        <p className="leading-relaxed">
          <span className="font-semibold">Ingrid</span> Worth reading the interview this cites before Thursday <Cite n={1} />
        </p>
      </div>
      <div className="mt-2.5 flex gap-2.5">
        <Avatar initials="MA" />
        <p className="leading-relaxed">
          <span className="font-semibold">Marcus</span> Does the same hold for teams over 50 seats?
        </p>
      </div>
    </Frame>
  );
}

/** Changelog 2.6: a transcript citation. */
export function TranscriptFragment({ className }: { className?: string }) {
  return (
    <Frame className={className} label="A citation into a meeting transcript, opening at 23 minutes 41 seconds where Sigrid speaks.">
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 font-medium">
          <SourceIcon name="mic" size={16} className="shrink-0" />
          <span className="truncate">Weekly sync, 14 Oct</span>
        </span>
        <span className="ui-muted shrink-0">23:41</span>
      </div>
      <div className="mt-3 grid gap-2">
        <p className="ui-muted leading-relaxed">
          <span className="font-semibold text-ink">Tomas</span> So the ranker change ships next week?
        </p>
        <p className="leading-relaxed">
          <span className="font-semibold">Sigrid</span> <mark className="passage-mark">Yes, behind a flag for the first two days</mark>, then for everyone.
        </p>
      </div>
    </Frame>
  );
}
