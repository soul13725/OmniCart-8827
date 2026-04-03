import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-border/70 bg-card/80">
      <div className="grid gap-10 px-6 py-10 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:py-14">
        <div className="space-y-6">
          <div className="inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
            Smart grocery delivery for every aisle in your home
          </div>
          <div className="space-y-4">
            <h1 className="max-w-2xl text-4xl font-black tracking-tight md:text-6xl">
              Fresh groceries, household essentials, and pharmacy staples in one SmartMart run.
            </h1>
            <p className="max-w-xl text-base text-muted-foreground md:text-lg">
              Discover Walmart-scale variety with Amazon-style speed, clean search, smart filters, and deal-driven browsing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/products">Start shopping</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/products?featured=true">Browse daily deals</Link>
            </Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: "Under 30 mins", text: "Fast-moving grocery baskets optimized for speed." },
            { title: "10 core aisles", text: "Cold drinks, groceries, bakery, medicines, beauty, and more." },
            { title: "Stock aware", text: "Inventory-driven add-to-cart and checkout flow." },
            { title: "Admin ready", text: "Product, order, inventory, and revenue visibility built in." }
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-border bg-background/70 p-5">
              <p className="text-lg font-bold">{item.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
