"use client";

import { Category } from "@/types/product";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface FilterValues {
  category: string;
  minPrice: string;
  maxPrice: string;
  ordering: string;
}

export function FilterSidebar({
  categories,
  filters,
  onChange,
  onReset
}: {
  categories: Category[];
  filters: FilterValues;
  onChange: (next: FilterValues) => void;
  onReset: () => void;
}) {
  return (
    <aside className="rounded-3xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Reset
        </Button>
      </div>
      <div className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">Category</label>
          <select
            value={filters.category}
            onChange={(event) => onChange({ ...filters, category: event.target.value })}
            className="h-11 w-full rounded-2xl border border-input bg-background px-4 text-sm"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label className="mb-2 block text-sm font-medium">Min price</label>
            <Input
              type="number"
              value={filters.minPrice}
              onChange={(event) => onChange({ ...filters, minPrice: event.target.value })}
              placeholder="0"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Max price</label>
            <Input
              type="number"
              value={filters.maxPrice}
              onChange={(event) => onChange({ ...filters, maxPrice: event.target.value })}
              placeholder="5000"
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Sort by</label>
          <select
            value={filters.ordering}
            onChange={(event) => onChange({ ...filters, ordering: event.target.value })}
            className="h-11 w-full rounded-2xl border border-input bg-background px-4 text-sm"
          >
            <option value="-created_at">Newest first</option>
            <option value="price">Price: low to high</option>
            <option value="-price">Price: high to low</option>
            <option value="-rating">Top rated</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
