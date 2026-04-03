"use client";

import { ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { addToCart, fetchCart } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { user } = useAuthStore();
  const { setCart, toggleCart } = useCartStore();
  const [loading, setLoading] = useState(false);

  const categoryLabel = typeof product.category === "string" ? product.category : product.category.name;

  const handleAddToCart = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      await addToCart({ product_id: product.id, quantity: 1 });
      const updatedCart = await fetchCart();
      setCart(updatedCart);
      toggleCart(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="group overflow-hidden border-border/70 bg-card/90 transition hover:-translate-y-1 hover:shadow-glow">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-secondary/50">
          {product.product_image ? (
            <Image
              src={product.product_image}
              alt={product.name}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">SmartMart product</div>
          )}
        </div>
      </Link>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge>{categoryLabel}</Badge>
            <Link href={`/products/${product.slug}`} className="mt-3 line-clamp-2 block font-semibold hover:text-primary">
              {product.name}
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">{product.brand}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-medium">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {Number(product.rating || 0).toFixed(1)}
          </div>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-lg font-bold">{formatCurrency(product.final_price || product.price)}</p>
            {product.discounted_price ? (
              <p className="text-sm text-muted-foreground line-through">{formatCurrency(product.price)}</p>
            ) : null}
          </div>
          <Button onClick={handleAddToCart} disabled={loading || product.quantity_in_stock < 1}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            {loading ? "Adding..." : "Add"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
