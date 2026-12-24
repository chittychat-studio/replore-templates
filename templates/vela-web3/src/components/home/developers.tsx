import Link from "next/link";
import { developers } from "@/content/site";
import { CodeTabs } from "./code-tabs";

/** For builders: the promise in one line, two links, and the real code to send a transfer. */
export function Developers() {
  return (
    <section id="developers" className="shell band scroll-mt-(--scroll-offset)" aria-labelledby="dev-title">
      <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="dev-title" className="band-title">
            {developers.title}
          </h2>
          <p className="mt-(--space-m) max-w-[36ch] text-intro leading-[1.4]">{developers.intro}</p>
          <ul role="list" className="mt-(--space-l) flex flex-wrap gap-x-8 gap-y-3">
            {developers.links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link-arrow">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <CodeTabs samples={developers.samples} />
        </div>
      </div>
    </section>
  );
}
