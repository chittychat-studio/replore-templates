import type { Metadata } from "next";
import { lanes, signIn } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignInForm } from "@/components/auth/sign-in-form";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: true } };

export default function SignInPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-(--gutter) py-6">
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <main id="main" tabIndex={-1} className="mx-auto my-auto w-full max-w-sm py-16 outline-none">
          <h1 className="text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] leading-tight">{signIn.title}</h1>
          <p className="mt-3 text-muted">{signIn.lead}</p>
          <SignInForm />
        </main>
      </div>
      <aside className="band-field hidden flex-col justify-end p-12 lg:flex" aria-label="Today on the floor, sample">
        <p className="max-w-[24ch] font-heading text-[clamp(2rem,1.2rem+2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em]">{signIn.aside}</p>
        <ul role="list" className="mt-10 grid grid-cols-4 gap-2">
          {lanes.map((l) => (
            <li key={l.stage} className="rounded-(--radius-m) bg-field-ink/10 p-3">
              <span className="block text-[0.8125rem] font-semibold opacity-80">{l.label}</span>
              <span className="mt-1 block font-heading text-[1.5rem] font-semibold leading-none [font-variant-numeric:tabular-nums]">{formatNumber(l.count)}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
