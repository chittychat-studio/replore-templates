"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./ui/logo";
import { ThemeToggle } from "./theme-toggle";
import { Close, Menu } from "./ui/glyphs";

/**
 * A plain bar: wordmark, four links, the theme switch and one action. On phones the links move
 * into a sheet under the bar; it closes on navigation, on Escape and when focus leaves it.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // Close on navigation (store the last path and compare during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    sheet.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="site-header" data-scrolled={scrolled || open ? "true" : "false"}>
      <div className="shell flex h-(--header-h) items-center justify-between gap-6">
        <Link href="/" className="link-quiet rounded-full text-ink" aria-label="Vela home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul role="list" className="flex items-center gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nav-link" aria-current={isCurrent(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href={nav.action.href} className="btn btn-sm btn-ink hidden sm:inline-flex">
            {nav.action.label}
          </Link>
          <button
            ref={button}
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink hover:bg-surface md:hidden"
            aria-expanded={open}
            aria-controls="menu-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="menu-sheet"
        ref={sheet}
        className="menu-sheet md:hidden"
        data-open={open ? "true" : "false"}
        hidden={!open}
        onBlur={(e) => {
          const next = e.relatedTarget as Node | null;
          if (next && !sheet.current?.contains(next) && next !== button.current) setOpen(false);
        }}
      >
        <nav aria-label="Main, phone">
          <ul role="list" className="grid gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="link-quiet flex min-h-14 items-center rounded-2xl px-4 font-heading text-[1.75rem] font-semibold tracking-[-0.02em] text-ink hover:bg-surface"
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={nav.action.href} className="btn btn-primary mt-5 w-full" onClick={() => setOpen(false)}>
            {nav.action.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
