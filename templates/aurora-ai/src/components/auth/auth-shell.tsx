import { auth, site } from "@/config/site";
import { Logo, Mark } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { initials } from "@/lib/format";

/** Split screen for sign in and sign up: the form on the ground, the brand on an ink panel. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  const q = auth.panelQuote;
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-(--gutter) pt-5 pb-10">
        <header className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </header>
        <main id="main" tabIndex={-1} className="mx-auto flex w-full max-w-[28rem] flex-1 flex-col justify-center py-12 outline-none">
          {children}
        </main>
        <p className="text-center text-caption text-muted">{site.sampleNote}</p>
      </div>

      <aside
        aria-label="About Aurora"
        className="relative hidden overflow-hidden bg-ink p-10 text-bg lg:m-3 lg:flex lg:flex-col lg:justify-between lg:rounded-panel xl:p-14"
      >
        <Mark className="w-[58%] max-w-[26rem] text-bg" dotColor="var(--accent)" />
        <figure className="max-w-[30rem]">
          <blockquote className="font-heading text-[clamp(1.5rem,1.1rem+1vw,2rem)] leading-[1.2] font-medium tracking-[-0.025em]">
            <p className="max-w-none">{q.quote}</p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3.5">
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-accent font-semibold text-accent-ink">
              {initials(q.name)}
            </span>
            <span>
              <span className="block font-semibold">{q.name}</span>
              <span className="block opacity-75">
                {q.role}, {q.org}
              </span>
            </span>
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}
