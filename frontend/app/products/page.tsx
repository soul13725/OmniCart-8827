"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { fetchCategories, fetchProducts } from "@/lib/api";
import type { Category, Product } from "@/types/product";

import { FilterSidebar } from "@/components/filter-sidebar";
import { Pagination } from "@/components/pagination";
import { ProductCard } from "@/components/product-card";
import { Spinner } from "@/components/ui/spinner";

interface FilterValues {
  category: string;
  minPrice: string;
  maxPrice: string;
  ordering: string;
}

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const filters = useMemo<FilterValues>(
    () => ({
      category: searchParams.get("category") || "",
      minPrice: searchParams.get("min_price") || "",
      maxPrice: searchParams.get("max_price") || "",
      ordering: searchParams.get("ordering") || "-created_at"
    }),
    [searchParams]
  );

  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") || "";

  const updateQuery = (next: Partial<FilterValues>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, value]) => {
      const mappedKey = key === "minPrice" ? "min_price" : key === "maxPrice" ? "max_price" : key;
      if (value) {
        params.set(mappedKey, value);
      } else {
        params.delete(mappedKey);
      }
    });
    params.set("page", "1");
    router.push(`/products?${params.toString()}`);
  };

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => undefined);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProducts({
      page,
      search,
      category: filters.category || undefined,
      min_price: filters.minPrice ? Number(filters.minPrice) : undefined,
      max_price: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      ordering: filters.ordering
    })
      .then((response) => {
        setProducts(response.results);
        setCount(response.count);
      })
      .finally(() => setLoading(false));
  }, [filters.category, filters.maxPrice, filters.minPrice, filters.ordering, page, search]);

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Smart discovery</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight">Shop the full SmartMart catalog</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Filter by aisle, compare prices, and discover daily essentials across grocery, pharmacy, beauty, and home care.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <FilterSidebar categories={categories} filters={filters} onChange={updateQuery} onReset={() => router.push("/products")} />
        <div className="space-y-8">
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <Spinner />
            </div>
          ) : (
            <>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {!products.length ? (
                <div className="rounded-3xl border border-dashed border-border p-8 text-center text-muted-foreground">
                  No products matched your current filters.
                </div>
              ) : null}
              <Pagination count={count} page={page} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
