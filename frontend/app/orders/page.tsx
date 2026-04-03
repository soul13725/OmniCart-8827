"use client";

import { useEffect, useState } from "react";

import { fetchOrders } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import type { Order } from "@/types/order";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export default function OrdersPage() {
  const { user, isHydrated } = useAuthGuard();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchOrders()
      .then((response) => setOrders(response.results))
      .finally(() => setLoading(false));
  }, [user]);

  if (!isHydrated || loading) {
    return (
      <div className="page-shell flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-6 py-10">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Orders</p>
        <h1 className="mt-2 text-4xl font-black">Your SmartMart order history</h1>
      </div>
      {orders.map((order) => (
        <Card key={order.id}>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{order.order_number}</p>
                <p className="text-sm text-muted-foreground">{formatDate(order.placed_at)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge>{order.status}</Badge>
                <Badge variant="secondary">{order.payment_status}</Badge>
              </div>
            </div>
            <div className="grid gap-2 text-sm text-muted-foreground">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <span>
                    {item.product_name} x {item.quantity}
                  </span>
                  <span>{formatCurrency(item.total_price)}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="font-medium">Total</span>
              <span className="text-lg font-bold">{formatCurrency(order.total)}</span>
            </div>
          </CardContent>
        </Card>
      ))}
      {!orders.length ? (
        <Card>
          <CardContent className="text-center text-muted-foreground">No orders yet. Your completed purchases will appear here.</CardContent>
        </Card>
      ) : null}
    </div>
  );
}
