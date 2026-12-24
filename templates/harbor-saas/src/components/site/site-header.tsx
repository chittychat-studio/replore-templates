"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { headerActions, nav } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Close, Menu } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so any navigation closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const sheetId = useId();

  // The bar gains its ground once content scrolls under it. Written to the DOM, so scrolling
  // never re-renders React.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      el.toggleAttribute("data-scrolled", window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Escape closes the menu and gives focus back to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <header ref={header} className={cn("site-header fixed inset-x-0 top-0 z-40", open && "bg-bg")}>
      <div className="shell flex h-(--header-h) items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul role="list" className="flex items-center gap-1">
            {nav.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-(--radius-m) px-3.5 py-2 text-[0.9375rem] font-medium no-underline transition-colors duration-200",
                      active ? "bg-surface text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link
            href={headerActions.signIn.href}
            className="hidden rounded-(--radius-m) px-3.5 py-2 text-[0.9375rem] font-medium text-ink no-underline transition-colors duration-200 hover:bg-surface sm:inline-flex"
          >
            {headerActions.signIn.label}
          </Link>
          <Link href={headerActions.primary.href} className="btn btn-primary btn-sm hidden sm:inline-flex">
            {headerActions.primary.label}
          </Link>
          <button
            ref={toggle}
            type="button"
            className="grid size-11 place-items-center rounded-(--radius-m) text-ink transition-colors hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls={sheetId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id={sheetId} className="sheet-in shell pb-4 lg:hidden">
          <nav aria-label="Menu" className="rounded-panel bg-surface p-2">
            <ul role="list" className="grid">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className="flex min-h-12 items-center rounded-(--radius-m) px-4 text-lg font-medium text-ink no-underline hover:bg-surface-2 aria-[current=page]:bg-surface-2"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link href={headerActions.signIn.href} onClick={close} className="btn btn-quiet bg-bg">
                {headerActions.signIn.label}
              </Link>
              <Link href={headerActions.primary.href} onClick={close} className="btn btn-primary">
                {headerActions.primary.label}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
