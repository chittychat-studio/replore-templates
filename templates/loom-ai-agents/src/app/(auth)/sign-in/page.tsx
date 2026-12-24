import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: auth.lead,
  robots: { index: false },
};

/*
  Sign in, UI only. The right half shows what is waiting for the person signing in: the reason
  they come back. On a phone it sits under the form.
*/
export default function SignInPage() {
  return (
    <main id="main" tabIndex={-1} className="grid min-h-svh outline-none lg:grid-cols-2">
      <div className="flex flex-col px-(--gutter) py-6">
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <div className="mx-auto my-auto w-full max-w-[26rem] py-(--space-xl)">
          <h1 className="section-title">{auth.title}</h1>
          <p className="mt-4 text-muted">{auth.lead}</p>
          <div className="mt-8">
            <SignInForm />
          </div>
          <p className="mt-8 text-muted">
            {auth.newHere}{" "}
            <Link href={auth.newLink.href} className="font-semibold text-ink">
              {auth.newLink.label}
            </Link>
          </p>
        </div>
      </div>

      <aside aria-labelledby="waiting-title" className="flex flex-col justify-center bg-field px-(--gutter) py-(--space-2xl) text-field-ink">
        <div className="mx-auto w-full max-w-[30rem]">
          <h2 id="waiting-title" className="text-[1.25rem] tracking-[-0.01em]">
            {auth.panel.title}
          </h2>
          <ul role="list" className="mt-6 grid gap-2">
            {auth.panel.items.map((it, i) => (
              <li key={it.title} className="rounded-panel bg-field-step p-5">
                <p className="font-semibold">{it.title}</p>
                <p className="mt-1 text-caption text-field-muted">{it.meta}</p>
                {i === 0 ? (
                  <div className="mt-4 flex gap-2" aria-hidden="true">
                    <span className="btn btn-sm btn-primary pointer-events-none">Approve</span>
                    <span className="btn btn-sm btn-on-field pointer-events-none">Open thread</span>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-caption text-field-muted">Sample items.</p>
        </div>
      </aside>
    </main>
  );
}
