import axios from "axios";

import { clearSession, getAccessToken, getRefreshToken, getStoredUser, persistSession } from "@/lib/token-storage";
import type {
  AuthTokens,
  LoginPayload,
  ProfilePayload,
  RegisterPayload,
  ResetPasswordPayload
} from "@/types/auth";
import type { Cart, CartPayload } from "@/types/cart";
import type { DashboardSummary, Order, OrderPayload, Payment } from "@/types/order";
import type { Category, PaginatedResponse, Product, ProductFilters, ReviewPayload } from "@/types/product";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL || (typeof window === "undefined" ? "http://localhost:8000/api/v1" : "/api/v1");

export const api = axios.create({
  baseURL
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        clearSession();
        throw error;
      }
      try {
        const response = await axios.post(`${baseURL}/auth/refresh/`, { refresh: refreshToken });
        const access = response.data.access as string;
        const user = getStoredUser();
        persistSession(access, refreshToken, user);
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        clearSession();
        throw refreshError;
      }
    }
    throw error;
  }
);

export async function login(payload: LoginPayload): Promise<AuthTokens> {
  const response = await api.post("/auth/login/", payload);
  return response.data;
}

export async function register(payload: RegisterPayload) {
  const response = await api.post("/auth/register/", payload);
  return response.data;
}

export async function forgotPassword(email: string) {
  const response = await api.post("/auth/password-reset/", { email });
  return response.data;
}

export async function resetPassword(payload: ResetPasswordPayload) {
  const response = await api.post("/auth/password-reset/confirm/", payload);
  return response.data;
}

export async function fetchMe() {
  const response = await api.get("/auth/me/");
  return response.data;
}

export async function fetchUsers() {
  const response = await api.get("/auth/users/");
  return response.data.results || response.data;
}

export async function updateUser(userId: number, payload: Record<string, unknown>) {
  const response = await api.patch(`/auth/users/${userId}/`, payload);
  return response.data;
}

export async function updateProfile(payload: ProfilePayload) {
  const response = await api.patch("/auth/me/", payload);
  return response.data;
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await api.get("/products/categories/");
  return response.data.results || response.data;
}

export async function fetchProducts(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
  const response = await api.get("/products/items/", { params: filters });
  return response.data;
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  const response = await api.get("/products/items/featured/");
  return response.data;
}

export async function fetchTrendingProducts(): Promise<Product[]> {
  const response = await api.get("/products/items/trending/");
  return response.data;
}

export async function fetchRecommendedProducts(): Promise<Product[]> {
  const response = await api.get("/products/items/recommendations/");
  return response.data;
}

export async function fetchProduct(slug: string): Promise<Product> {
  const response = await api.get(`/products/items/${slug}/`);
  return response.data;
}

export async function createProduct(payload: Record<string, unknown>) {
  const response = await api.post("/products/items/", payload);
  return response.data;
}

export async function deleteProduct(slug: string) {
  await api.delete(`/products/items/${slug}/`);
}

export async function createCategory(payload: Record<string, unknown>) {
  const response = await api.post("/products/categories/", payload);
  return response.data;
}

export async function deleteCategory(slug: string) {
  await api.delete(`/products/categories/${slug}/`);
}

export async function createReview(payload: ReviewPayload) {
  const response = await api.post("/products/reviews/", payload);
  return response.data;
}

export async function fetchCart(): Promise<Cart> {
  const response = await api.get("/cart/");
  return response.data;
}

export async function addToCart(payload: CartPayload): Promise<Cart> {
  const response = await api.post("/cart/", payload);
  return response.data;
}

export async function updateCartItem(itemId: number, quantity: number): Promise<Cart> {
  const response = await api.patch(`/cart/${itemId}/`, { quantity });
  return response.data;
}

export async function removeCartItem(itemId: number): Promise<Cart> {
  const response = await api.delete(`/cart/${itemId}/`);
  return response.data;
}

export async function clearCart(): Promise<Cart> {
  const response = await api.post("/cart/clear/");
  return response.data;
}

export async function submitOrder(payload: OrderPayload): Promise<Order> {
  const response = await api.post("/orders/", payload);
  return response.data;
}

export async function fetchOrders(): Promise<PaginatedResponse<Order>> {
  const response = await api.get("/orders/");
  return response.data;
}

export async function markOrderDelivered(orderId: number) {
  const response = await api.post(`/orders/${orderId}/mark_delivered/`);
  return response.data;
}

export async function fetchPayments(): Promise<PaginatedResponse<Payment>> {
  const response = await api.get("/payments/");
  return response.data;
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const response = await api.get("/analytics/dashboard/");
  return response.data;
}
