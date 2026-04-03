"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { clearCart, fetchCart, removeCartItem, updateCartItem } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export default function CartPage() {
  const { user, isHydrated } = useAuthStore();
  const { cart, setCart } = useCartStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    fetchCart()
      .then(setCart)
      .finally(() => setLoading(false));
  }, [setCart, user]);

  const handleQuantityChange = async (itemId: number, quantity: number) => {
    const updatedCart = await updateCartItem(itemId, quantity);
    setCart(updatedCart);
  };

  const handleRemove = async (itemId: number) => {
    const updatedCart = await removeCartItem(itemId);
    setCart(updatedCart);
  };

  const handleClear = async () => {
    const updatedCart = await clearCart();
    setCart(updatedCart);
  };

  if (!isHydrated || loading) {
    return (
      <div className="page-shell flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page-shell py-12">
        <Card>
          <CardContent className="space-y-4 text-center">
            <h1 className="text-3xl font-black">Sign in to manage your cart</h1>
            <p className="text-muted-foreground">Your SmartMart cart is tied to your account for secure checkout and order history.</p>
            <div className="flex justify-center gap-3">
              <Button asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/products">Continue shopping</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Cart</p>
          <h1 className="mt-2 text-4xl font-black">Review your SmartMart basket</h1>
        </div>
        <Button variant="outline" onClick={handleClear} disabled={!cart?.items.length}>
          Clear cart
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart?.items?.length ? (
            cart.items.map((item) => (
              <Card key={item.id}>
                <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold">{item.product.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.product.brand}</p>
                    <p className="mt-2 font-medium">{formatCurrency(item.line_total)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(event) => handleQuantityChange(item.id, Number(event.target.value || 1))}
                      className="w-24"
                    />
                    <Button variant="ghost" onClick={() => handleRemove(item.id)}>
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="text-center text-muted-foreground">
                Your cart is empty. Add a few essentials to get started.
              </CardContent>
            </Card>
          )}
        </div>

        <Card className="h-fit">
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-bold">Order summary</h2>
            <div className="flex items-center justify-between">
              <span>Items</span>
              <span>{cart?.total_items || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">{formatCurrency(cart?.subtotal || 0)}</span>
            </div>
            <p className="text-sm text-muted-foreground">Taxes and delivery charges are calculated at checkout.</p>
            <Button className="w-full" asChild disabled={!cart?.items.length}>
              <Link href="/checkout">Proceed to checkout</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
