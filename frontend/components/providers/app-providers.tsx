"use client";

import { useEffect } from "react";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { fetchCart, fetchMe } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const { accessToken, hydrate, isHydrated, logout, setUser } = useAuthStore();
  const { clear, setCart } = useCartStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    let isActive = true;

    if (!isHydrated) {
      return () => {
        isActive = false;
      };
    }

    if (!accessToken) {
      clear();
      return () => {
        isActive = false;
      };
    }

    const syncSession = async () => {
      try {
        const user = await fetchMe();
        if (!isActive) return;
        setUser(user);
        const cart = await fetchCart();
        if (!isActive) return;
        setCart(cart);
      } catch (error: unknown) {
        if (!isActive) return;
        const status = typeof error === "object" && error !== null && "response" in error
          ? (error as { response?: { status?: number } }).response?.status
          : undefined;
        if (status === 401) {
          logout();
        }
        clear();
      }
    };

    syncSession();

    return () => {
      isActive = false;
    };
  }, [accessToken, clear, isHydrated, logout, setCart, setUser]);

  return <ThemeProvider>{children}</ThemeProvider>;
}
