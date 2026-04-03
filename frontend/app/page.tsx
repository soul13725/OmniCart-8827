"use client";

import { useEffect, useState } from "react";

import {
  fetchCategories,
  fetchFeaturedProducts,
  fetchRecommendedProducts,
  fetchTrendingProducts
} from "@/lib/api";
import type { Category, Product } from "@/types/product";

import { CategoryGrid } from "@/components/sections/category-grid";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductCarousel } from "@/components/sections/product-carousel";
import { Spinner } from "@/components/ui/spinner";

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchCategories(),
      fetchFeaturedProducts(),
      fetchTrendingProducts(),
      fetchRecommendedProducts()
    ])
      .then(([categoriesData, featuredData, trendingData, recommendedData]) => {
        setCategories(categoriesData);
        setFeatured(featuredData);
        setTrending(trendingData);
        setRecommended(recommendedData);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="page-shell flex min-h-[60vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-16 py-10">
      <HeroSection />
      <CategoryGrid categories={categories.slice(0, 10)} />
      <ProductCarousel title="Daily deals carousel" subtitle="Featured offers" products={featured} />
      <ProductCarousel title="Trending products" subtitle="Popular now" products={trending} />
      <ProductCarousel title="Recommended for you" subtitle="Smart picks" products={recommended} />
    </div>
  );
}
