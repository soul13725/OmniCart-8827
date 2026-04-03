"use client";

import { create } from "zustand";

import type { Cart } from "@/types/cart";

interface CartState {
  cart: Cart | null;
  isOpen: boolean;
  setCart: (cart: Cart | null) => void;
  toggleCart: (open?: boolean) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isOpen: false,
  setCart: (cart) => set({ cart }),
  toggleCart: (open) => set((state) => ({ isOpen: typeof open === "boolean" ? open : !state.isOpen })),
  clear: () => set({ cart: null })
}));
