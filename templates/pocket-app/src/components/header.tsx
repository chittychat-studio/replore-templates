"use client";
/*
  Header: wordmark, four links, the theme switch and one action. Below 48rem the links fold into
  a panel behind a menu button (Escape closes it and returns focus to the button).
*/
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/config/site";
import { CloseIcon, MenuIcon, SundialMark } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="site-header" data-open={open ? "" : undefined}>
      <div className="shell site-header__bar">
        <Link href="/" className="wordmark" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
          <SundialMark size={30} />
          <span>{site.name}</span>
        </Link>

        <nav className="site-nav" aria-label="Main">
          <ul role="list">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <Link href={site.navAction.href} className="btn btn--ink btn--small site-header__cta">
            {site.navAction.label}
          </Link>
          <button
            ref={button}
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id={panelId} className="menu-panel" hidden={!open}>
        <nav aria-label="Main, mobile" className="shell">
          <ul role="list">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={site.navAction.href} className="btn btn--ink" onClick={() => setOpen(false)}>
                {site.navAction.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
