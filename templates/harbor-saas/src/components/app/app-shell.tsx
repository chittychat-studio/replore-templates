"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { app } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Close, Menu } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href === "/app") return pathname === "/app" || pathname === "/app/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavList({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <ul role="list" className="grid gap-1">
      {app.nav.map((item) => (
        <li key={item.href}>
          <Link href={item.href} onClick={onNavigate} className="app-nav-link" aria-current={isActive(pathname, item.href) ? "page" : undefined}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SidebarBody({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const siteId = useId();
  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Logo href="/app" className="px-1.5 pt-1" />
      <div>
        <label htmlFor={siteId} className="sr-only">
          Site
        </label>
        <select id={siteId} className="control bg-bg text-[0.9375rem] font-semibold" defaultValue={app.sites[0]}>
          {app.sites.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <nav aria-label="App">
        <NavList pathname={pathname} onNavigate={onNavigate} />
      </nav>
      <div className="mt-auto grid gap-3">
        <p className="rounded-(--radius-m) bg-accent-wash p-3 text-[0.8125rem] leading-snug">{app.sampleBanner}</p>
        <Link href={app.backToSite.href} className="app-nav-link">
          {app.backToSite.label}
        </Link>
      </div>
    </div>
  );
}

/**
 * The app frame: a sidebar on wide screens, a top bar with a drawer on phones and tablets,
 * a search field, the theme switch and the signed-in person.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const drawerId = useId();

  useEffect(() => {
    if (!open) return;
    drawer.current?.querySelector<HTMLElement>("a, select, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="app-grid ui text-[0.9375rem]">
      <aside className="sticky top-0 hidden h-svh bg-surface lg:block">
        <SidebarBody pathname={pathname} />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-ink/40" onClick={() => setOpenOn(null)} />
          <div ref={drawer} id={drawerId} role="dialog" aria-modal="true" aria-label="App menu" className="drawer-in absolute inset-y-0 left-0 w-[min(19rem,85vw)] bg-surface">
            <button type="button" aria-label="Close menu" onClick={() => setOpenOn(null)} className="absolute right-3 top-3 grid size-10 place-items-center rounded-(--radius-m) hover:bg-surface-2">
              <Close size={20} />
            </button>
            <SidebarBody pathname={pathname} onNavigate={() => setOpenOn(null)} />
          </div>
        </div>
      ) : null}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 bg-bg">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              ref={toggle}
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls={drawerId}
              onClick={() => setOpenOn(pathname)}
              className="grid size-10 place-items-center rounded-(--radius-m) hover:bg-surface lg:hidden"
            >
              <Menu size={21} />
            </button>
            <form role="search" className="relative w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor={searchId} className="sr-only">
                {app.searchPlaceholder}
              </label>
              <input id={searchId} type="search" placeholder={app.searchPlaceholder} className="control min-h-10 border-transparent bg-surface text-[0.9375rem]" />
            </form>
            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle />
              <span className={cn("grid size-9 place-items-center rounded-(--radius-m) bg-ink text-[0.8125rem] font-bold text-bg")} title={`${app.user.name}, ${app.user.role}`}>
                <span aria-hidden="true">{app.user.initials}</span>
                <span className="sr-only">
                  Signed in as {app.user.name}, {app.user.role}
                </span>
              </span>
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1} className="px-4 pb-16 pt-4 outline-none sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
