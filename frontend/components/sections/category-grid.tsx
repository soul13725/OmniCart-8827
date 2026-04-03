import Link from "next/link";

import type { Category } from "@/types/product";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Featured categories</p>
          <h2 className="text-2xl font-bold">Browse every SmartMart aisle</h2>
        </div>
        <Link href="/products" className="text-sm font-semibold text-primary">
          View all
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="rounded-3xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:shadow-glow"
          >
            <p className="text-lg font-bold">{category.name}</p>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {category.description || "Discover curated essentials in this aisle."}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
