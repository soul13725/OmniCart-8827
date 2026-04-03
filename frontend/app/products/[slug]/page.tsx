"use client";

import { ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

import { addToCart, createReview, fetchCart, fetchProduct } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { user } = useAuthStore();
  const { setCart, toggleCart } = useCartStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: "", comment: "" });

  useEffect(() => {
    if (!params.slug) return;
    fetchProduct(params.slug)
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [params.slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    if (!user) {
      router.push("/login");
      return;
    }
    await addToCart({ product_id: product.id, quantity });
    const cart = await fetchCart();
    setCart(cart);
    toggleCart(true);
  };

  const handleReviewSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!product) return;
    if (!user) {
      router.push("/login");
      return;
    }
    setReviewLoading(true);
    try {
      await createReview({ product: product.id, ...reviewForm });
      const refreshed = await fetchProduct(product.slug);
      setProduct(refreshed);
      setReviewForm({ rating: 5, title: "", comment: "" });
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading || !product) {
    return (
      <div className="page-shell flex min-h-[60vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const categoryLabel = typeof product.category === "string" ? product.category : product.category.name;

  return (
    <div className="page-shell space-y-10 py-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <Card className="overflow-hidden">
          <div className="relative aspect-square bg-secondary/50">
            {product.product_image ? (
              <Image src={product.product_image} alt={product.name} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">Product image</div>
            )}
          </div>
          {product.gallery_images?.length ? (
            <div className="grid grid-cols-4 gap-3 p-6">
              {product.gallery_images.map((image) => (
                <div key={image.id} className="relative aspect-square overflow-hidden rounded-2xl border border-border">
                  <Image src={image.image} alt={image.alt_text || product.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          ) : null}
        </Card>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge>{categoryLabel}</Badge>
            {product.featured ? <Badge variant="secondary">Daily deal</Badge> : null}
            {product.best_seller ? <Badge variant="success">Best seller</Badge> : null}
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight">{product.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{product.brand}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm font-medium">
              <Star className="h-4 w-4 fill-accent text-accent" />
              {Number(product.rating || 0).toFixed(1)}
            </div>
            <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
            <span className="text-sm text-muted-foreground">Unit: {product.unit}</span>
          </div>
          <div>
            <p className="text-3xl font-black">{formatCurrency(product.final_price || product.price)}</p>
            {product.discounted_price ? (
              <p className="mt-1 text-sm text-muted-foreground line-through">{formatCurrency(product.price)}</p>
            ) : null}
          </div>
          <p className="leading-7 text-muted-foreground">{product.description}</p>
          <div className="grid gap-3 rounded-3xl border border-border bg-card p-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Stock</p>
              <p className="font-semibold">{product.quantity_in_stock} available</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Expiry</p>
              <p className="font-semibold">{formatDate(product.expiry_date)}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Input
              type="number"
              min={1}
              max={Math.max(product.quantity_in_stock, 1)}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value || 1))}
              className="w-28"
            />
            <Button onClick={handleAddToCart} size="lg" disabled={product.quantity_in_stock < 1}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to cart
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardContent className="space-y-5">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Customer reviews</p>
              <h2 className="mt-2 text-2xl font-bold">What shoppers are saying</h2>
            </div>
            {product.reviews?.length ? (
              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <div key={review.id} className="rounded-3xl border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{review.title}</p>
                        <p className="text-sm text-muted-foreground">{review.user_name || review.user_email}</p>
                      </div>
                      <Badge>{review.rating}/5</Badge>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No reviews yet. Be the first to share your experience.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-5">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Write a review</p>
              <h2 className="mt-2 text-2xl font-bold">Help other shoppers choose better</h2>
            </div>
            {!user ? <p className="text-sm text-muted-foreground">Sign in to submit a verified product review.</p> : null}
            <form className="space-y-4" onSubmit={handleReviewSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium">Rating</label>
                <select
                  value={reviewForm.rating}
                  onChange={(event) => setReviewForm((state) => ({ ...state, rating: Number(event.target.value) }))}
                  className="h-11 w-full rounded-2xl border border-input bg-background px-4 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>
                      {value} stars
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Title</label>
                <Input
                  value={reviewForm.title}
                  onChange={(event) => setReviewForm((state) => ({ ...state, title: event.target.value }))}
                  placeholder="Quick headline"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Comment</label>
                <Textarea
                  value={reviewForm.comment}
                  onChange={(event) => setReviewForm((state) => ({ ...state, comment: event.target.value }))}
                  placeholder="Tell us what you liked or disliked"
                  required
                />
              </div>
              <Button type="submit" disabled={reviewLoading}>
                {reviewLoading ? "Submitting..." : "Submit review"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
