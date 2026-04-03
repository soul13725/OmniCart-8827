export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image?: string | null;
  is_active: boolean;
  display_order: number;
}

export interface Review {
  id: number;
  product: number;
  user_name: string;
  user_email: string;
  rating: number;
  title: string;
  comment: string;
  is_verified_purchase: boolean;
  created_at: string;
}

export interface ProductImage {
  id: number;
  image: string;
  alt_text: string;
  sort_order: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: Category | string;
  brand: string;
  price: string;
  discounted_price?: string | null;
  final_price?: string;
  quantity_in_stock: number;
  sku: string;
  unit: "kg" | "liter" | "packet" | "piece";
  expiry_date?: string | null;
  product_image?: string | null;
  gallery_images?: ProductImage[];
  rating: number;
  featured: boolean;
  best_seller: boolean;
  is_active?: boolean;
  reviews?: Review[];
}

export interface ProductFilters {
  page?: number;
  search?: string;
  category?: string;
  brand?: string;
  min_price?: number;
  max_price?: number;
  ordering?: string;
  featured?: boolean;
  best_seller?: boolean;
  in_stock?: boolean;
}

export interface ReviewPayload {
  product: number;
  rating: number;
  title: string;
  comment: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
