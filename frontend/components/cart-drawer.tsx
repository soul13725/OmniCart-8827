"use client";

import { X } from "lucide-react";
import Link from "next/link";

import { removeCartItem } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { cart, isOpen, toggleCart, setCart } = useCartStore();

  const handleRemove = async (itemId: number) => {
    const updatedCart = await removeCartItem(itemId);
    setCart(updatedCart);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition ${isOpen ? "pointer-events-auto bg-black/35" : "pointer-events-none bg-transparent"}`}
      onClick={() => toggleCart(false)}
    >
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background p-6 shadow-2xl transition-transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Your cart</h3>
            <p className="text-sm text-muted-foreground">{cart?.total_items || 0} items ready for checkout</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => toggleCart(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
          {cart?.items?.length ? (
            cart.items.map((item) => (
              <div key={item.id} className="rounded-3xl border border-border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Qty {item.quantity} | {formatCurrency(item.line_total)}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleRemove(item.id)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-border p-6 text-sm text-muted-foreground">
              Your cart is empty. Start adding items from the store.
            </div>
          )}
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <div className="flex items-center justify-between">
            <span className="font-medium">Subtotal</span>
            <span className="text-lg font-bold">{formatCurrency(cart?.subtotal || 0)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" asChild>
              <Link href="/cart">View cart</Link>
            </Button>
            <Button asChild>
              <Link href="/checkout">Checkout</Link>
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
