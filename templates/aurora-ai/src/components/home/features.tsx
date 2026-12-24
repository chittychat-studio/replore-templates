import { features } from "@/config/site";
import type { Feature } from "@/config/types";
import {
  ChatFragment,
  CitationFragment,
  ContradictionFragment,
  FilesFragment,
  PermissionsFragment,
  UnknownFragment,
} from "@/components/fragments/fragments";
import { cn } from "@/lib/cn";

/*
  The bento: six tiles of different sizes on a 12-column grid, each carrying a piece of the real
  product instead of an icon. Spans: a 7 + 5 pair over two rows, then three 4-column tiles.
*/
const layout: Record<Feature["id"], { tile: string; Visual: (p: { className?: string }) => React.ReactNode; fragment: string }> = {
  citations: { tile: "lg:col-span-7 lg:row-span-2", Visual: CitationFragment, fragment: "lg:max-w-[34rem]" },
  files: { tile: "lg:col-span-5", Visual: FilesFragment, fragment: "" },
  unknown: { tile: "lg:col-span-5", Visual: UnknownFragment, fragment: "" },
  permissions: { tile: "lg:col-span-4", Visual: PermissionsFragment, fragment: "" },
  contradictions: { tile: "lg:col-span-4", Visual: ContradictionFragment, fragment: "" },
  chat: { tile: "md:col-span-2 lg:col-span-4", Visual: ChatFragment, fragment: "" },
};

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="section">
      <div className="wrap">
        <div className="max-w-[46rem]">
          <h2 id="features-title" data-reveal>
            {features.title}
          </h2>
          <p data-reveal className="mt-6 text-intro leading-[1.4]">
            {features.lead}
          </p>
        </div>

        <ul data-reveal-group className="mt-(--space-xl) grid gap-3 md:grid-cols-2 lg:grid-cols-12">
          {features.items.map((f) => {
            const { tile, Visual, fragment } = layout[f.id];
            const big = f.id === "citations";
            return (
              <li
                key={f.id}
                data-reveal
                className={cn(
                  "flex flex-col gap-6 rounded-panel bg-surface p-5 sm:p-7",
                  big && "md:col-span-2 lg:p-10",
                  tile,
                )}
              >
                <div className={cn(big && "lg:max-w-[30rem]")}>
                  <h3 className={cn(big && "text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-[1.08]")}>{f.title}</h3>
                  <p className={cn("mt-3 text-muted", big && "mt-4 text-copy")}>{f.body}</p>
                </div>
                <Visual className={cn("mt-auto", fragment)} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
