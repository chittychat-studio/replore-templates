import type { ReactNode } from "react";

/** The top of an inner page: its title and one line on what is here, with room for an aside. */
export function PageIntro({ title, intro, aside }: { title: string; intro: string; aside?: ReactNode }) {
  return (
    <header className="shell grid gap-x-12 gap-y-8 pt-(--space-2xl) pb-(--space-xl) lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <h1 className="page-title">{title}</h1>
        <p className="intro mt-(--space-m)">{intro}</p>
      </div>
      {aside ? <div className="lg:col-span-5">{aside}</div> : null}
    </header>
  );
}
