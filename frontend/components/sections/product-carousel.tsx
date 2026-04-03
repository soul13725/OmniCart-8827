"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

import type { Product } from "@/types/product";

import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export function ProductCarousel({
  title,
  subtitle,
  products
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  const [index, setIndex] = useState(0);
  const visible = products.slice(index, index + 4);

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">{subtitle}</p>
          <h2 className="text-2xl font-bold">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => setIndex((value) => Math.max(0, value - 1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIndex((value) => Math.min(Math.max(products.length - 4, 0), value + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </section>
  );
}
