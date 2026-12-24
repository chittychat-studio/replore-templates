"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BagIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { useShop } from "@/components/shop-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { store } from "@/config/store";
import { useCart } from "@/lib/cart";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { openCart } = useShop();
  const cart = useCart();
  const count = cart.lines.reduce((n, l) => n + l.qty, 0);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  // The menu belongs to the page it was opened on, so a navigation closes it without an effect.
  const menuOpen = menuFor === pathname;

  return (
    <>
      <p className="block w-full max-w-none bg-field px-(--gutter) py-2 text-center text-caption text-field-ink">{store.announcement}</p>
      <header className="sticky top-0 z-40 bg-bg">
        <div className="shell flex h-(--header-h) items-center gap-6">
          <Link href="/" className="wordmark inline-flex min-h-11 items-center text-[1.75rem]" aria-label={`${store.name}, home`}>
            {store.name}
          </Link>
          <nav aria-label="Main" className="hidden md:block">
            <ul role="list" className="flex items-center gap-1">
              {store.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className="link-quiet inline-flex min-h-11 items-center px-3 aria-[current=page]:underline aria-[current=page]:underline-offset-8"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              className="icon-button w-auto gap-2 px-3"
              onClick={openCart}
              aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
              aria-haspopup="dialog"
            >
              <span className="inline-flex items-center gap-2">
                <BagIcon />
                <span className="min-w-[1ch] font-semibold tabular-nums" aria-hidden="true">
                  {count > 0 ? count : ""}
                </span>
              </span>
            </button>
            <button
              type="button"
              className="icon-button md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuFor(menuOpen ? null : pathname)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <nav id="mobile-menu" aria-label="Main" hidden={!menuOpen} className="bg-bg pb-6 md:hidden">
          <ul role="list" className="shell grid gap-1">
            {store.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  onClick={() => setMenuFor(null)}
                  className="link-quiet flex min-h-12 items-center bg-surface px-4 text-intro aria-[current=page]:bg-ink aria-[current=page]:text-bg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
