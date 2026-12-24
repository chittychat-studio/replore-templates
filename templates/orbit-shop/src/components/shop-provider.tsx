"use client";
/*
  Store-wide UI state: whether the cart drawer is open, and a polite live region that tells
  screen readers what just changed ("Added the Pleat set to your cart").
*/
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CartDrawer } from "@/components/cart-drawer";

interface ShopUI {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  announce: (message: string) => void;
}

const ShopContext = createContext<ShopUI | null>(null);

export function useShop(): ShopUI {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [message, setMessage] = useState("");
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const announce = useCallback((m: string) => {
    // Clear first so the same message twice is still read out.
    setMessage("");
    requestAnimationFrame(() => setMessage(m));
  }, []);
  const value = useMemo(() => ({ cartOpen, openCart, closeCart, announce }), [cartOpen, openCart, closeCart, announce]);

  return (
    <ShopContext.Provider value={value}>
      {children}
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <p className="sr-only" role="status" aria-live="polite">
        {message}
      </p>
    </ShopContext.Provider>
  );
}
