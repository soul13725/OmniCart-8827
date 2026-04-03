"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

import { fetchCart, submitOrder } from "@/lib/api";
import { PAYMENT_METHODS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useCartStore } from "@/store/cart-store";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isHydrated } = useAuthGuard();
  const { cart, setCart } = useCartStore();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    phone_number: "",
    address_line_1: "",
    address_line_2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "India",
    payment_method: "cash_on_delivery",
    notes: ""
  });

  useEffect(() => {
    if (!user) return;
    setForm((state) => ({
      ...state,
      full_name: user.full_name || `${user.first_name} ${user.last_name}`.trim(),
      phone_number: user.phone_number || "",
      address_line_1: user.address_line_1 || "",
      address_line_2: user.address_line_2 || "",
      city: user.city || "",
      state: user.state || "",
      postal_code: user.postal_code || "",
      country: user.country || "India"
    }));
    fetchCart()
      .then(setCart)
      .finally(() => setLoading(false));
  }, [setCart, user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await submitOrder({
        shipping_address: {
          full_name: form.full_name,
          phone_number: form.phone_number,
          address_line_1: form.address_line_1,
          address_line_2: form.address_line_2,
          city: form.city,
          state: form.state,
          postal_code: form.postal_code,
          country: form.country
        },
        billing_address: {
          full_name: form.full_name,
          phone_number: form.phone_number,
          address_line_1: form.address_line_1,
          address_line_2: form.address_line_2,
          city: form.city,
          state: form.state,
          postal_code: form.postal_code,
          country: form.country
        },
        payment_method: form.payment_method,
        notes: form.notes
      });
      const refreshedCart = await fetchCart();
      setCart(refreshedCart);
      router.push("/orders");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isHydrated || loading) {
    return (
      <div className="page-shell flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Checkout</p>
        <h1 className="mt-2 text-4xl font-black">Secure your SmartMart delivery</h1>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
              <Input value={form.full_name} onChange={(event) => setForm((state) => ({ ...state, full_name: event.target.value }))} placeholder="Full name" required />
              <Input value={form.phone_number} onChange={(event) => setForm((state) => ({ ...state, phone_number: event.target.value }))} placeholder="Phone number" required />
              <div className="md:col-span-2">
                <Input value={form.address_line_1} onChange={(event) => setForm((state) => ({ ...state, address_line_1: event.target.value }))} placeholder="Address line 1" required />
              </div>
              <div className="md:col-span-2">
                <Input value={form.address_line_2} onChange={(event) => setForm((state) => ({ ...state, address_line_2: event.target.value }))} placeholder="Address line 2" />
              </div>
              <Input value={form.city} onChange={(event) => setForm((state) => ({ ...state, city: event.target.value }))} placeholder="City" required />
              <Input value={form.state} onChange={(event) => setForm((state) => ({ ...state, state: event.target.value }))} placeholder="State" required />
              <Input value={form.postal_code} onChange={(event) => setForm((state) => ({ ...state, postal_code: event.target.value }))} placeholder="Postal code" required />
              <Input value={form.country} onChange={(event) => setForm((state) => ({ ...state, country: event.target.value }))} placeholder="Country" required />
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Payment method</label>
                <select
                  value={form.payment_method}
                  onChange={(event) => setForm((state) => ({ ...state, payment_method: event.target.value }))}
                  className="h-11 w-full rounded-2xl border border-input bg-background px-4 text-sm"
                >
                  {PAYMENT_METHODS.map((method) => (
                    <option key={method.value} value={method.value}>
                      {method.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <Textarea
                  value={form.notes}
                  onChange={(event) => setForm((state) => ({ ...state, notes: event.target.value }))}
                  placeholder="Delivery notes"
                />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" className="w-full" disabled={submitting || !cart?.items.length}>
                  {submitting ? "Placing order..." : "Place order"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-bold">Summary</h2>
            {cart?.items?.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span>
                  {item.product.name} x {item.quantity}
                </span>
                <span>{formatCurrency(item.line_total)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatCurrency(cart?.subtotal || 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
