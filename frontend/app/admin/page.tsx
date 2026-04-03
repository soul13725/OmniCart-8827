"use client";

import { FormEvent, useEffect, useState } from "react";

import {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  fetchCategories,
  fetchDashboardSummary,
  fetchOrders,
  fetchProducts,
  fetchUsers,
  markOrderDelivered,
  updateUser
} from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import type { AuthUser } from "@/types/auth";
import type { DashboardSummary, Order } from "@/types/order";
import type { Category, Product } from "@/types/product";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

const emptyProductForm = {
  name: "",
  slug: "",
  description: "",
  category_id: "",
  brand: "",
  price: "",
  discounted_price: "",
  quantity_in_stock: "",
  sku: "",
  unit: "piece",
  expiry_date: ""
};

export default function AdminPage() {
  const { user, isHydrated } = useAuthGuard({ adminOnly: true });
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [categoryForm, setCategoryForm] = useState({ name: "", slug: "", description: "" });

  const loadAdminData = async () => {
    const [summaryData, productData, categoryData, orderData, userData] = await Promise.all([
      fetchDashboardSummary(),
      fetchProducts({ page: 1 }),
      fetchCategories(),
      fetchOrders(),
      fetchUsers()
    ]);
    setSummary(summaryData);
    setProducts(productData.results);
    setCategories(categoryData);
    setOrders(orderData.results);
    setUsers(userData);
  };

  useEffect(() => {
    if (!user) return;
    loadAdminData().finally(() => setLoading(false));
  }, [user]);

  const handleCreateProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await createProduct({
      ...productForm,
      category_id: Number(productForm.category_id),
      price: Number(productForm.price),
      discounted_price: productForm.discounted_price ? Number(productForm.discounted_price) : null,
      quantity_in_stock: Number(productForm.quantity_in_stock),
      expiry_date: productForm.expiry_date || null
    });
    setProductForm(emptyProductForm);
    await loadAdminData();
  };

  const handleCreateCategory = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await createCategory(categoryForm);
    setCategoryForm({ name: "", slug: "", description: "" });
    await loadAdminData();
  };

  if (!isHydrated || loading) {
    return (
      <div className="page-shell flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-10 py-10">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Admin dashboard</p>
        <h1 className="mt-2 text-4xl font-black">Operate SmartMart at production scale</h1>
      </div>

      <div className="grid gap-5 md:grid-cols-4">
        <Card><CardContent><p className="text-sm text-muted-foreground">Users</p><p className="mt-2 text-3xl font-black">{summary?.users_count || 0}</p></CardContent></Card>
        <Card><CardContent><p className="text-sm text-muted-foreground">Products</p><p className="mt-2 text-3xl font-black">{summary?.products_count || 0}</p></CardContent></Card>
        <Card><CardContent><p className="text-sm text-muted-foreground">Orders</p><p className="mt-2 text-3xl font-black">{summary?.orders_count || 0}</p></CardContent></Card>
        <Card><CardContent><p className="text-sm text-muted-foreground">Revenue</p><p className="mt-2 text-3xl font-black">{formatCurrency(summary?.revenue_total || 0)}</p></CardContent></Card>
      </div>

      <Card>
        <CardContent className="space-y-5">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Dashboard charts</p>
            <h2 className="mt-2 text-2xl font-bold">Category inventory distribution</h2>
          </div>
          <div className="space-y-4">
            {summary?.category_counts.map((entry) => (
              <div key={entry.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>{entry.name}</span>
                  <span>{entry.product_count} products</span>
                </div>
                <div className="h-3 rounded-full bg-secondary">
                  <div className="h-3 rounded-full bg-primary" style={{ width: `${Math.min(entry.product_count * 12, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-8 xl:grid-cols-2">
        <Card>
          <CardContent>
            <h2 className="mb-5 text-2xl font-bold">Add product</h2>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={handleCreateProduct}>
              <Input value={productForm.name} onChange={(event) => setProductForm((state) => ({ ...state, name: event.target.value }))} placeholder="Product name" required />
              <Input value={productForm.slug} onChange={(event) => setProductForm((state) => ({ ...state, slug: event.target.value }))} placeholder="Slug (optional)" />
              <div className="md:col-span-2">
                <Textarea value={productForm.description} onChange={(event) => setProductForm((state) => ({ ...state, description: event.target.value }))} placeholder="Description" required />
              </div>
              <select value={productForm.category_id} onChange={(event) => setProductForm((state) => ({ ...state, category_id: event.target.value }))} className="h-11 rounded-2xl border border-input bg-background px-4 text-sm" required>
                <option value="">Select category</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
              <Input value={productForm.brand} onChange={(event) => setProductForm((state) => ({ ...state, brand: event.target.value }))} placeholder="Brand" required />
              <Input type="number" value={productForm.price} onChange={(event) => setProductForm((state) => ({ ...state, price: event.target.value }))} placeholder="Price" required />
              <Input type="number" value={productForm.discounted_price} onChange={(event) => setProductForm((state) => ({ ...state, discounted_price: event.target.value }))} placeholder="Discounted price" />
              <Input type="number" value={productForm.quantity_in_stock} onChange={(event) => setProductForm((state) => ({ ...state, quantity_in_stock: event.target.value }))} placeholder="Stock" required />
              <Input value={productForm.sku} onChange={(event) => setProductForm((state) => ({ ...state, sku: event.target.value }))} placeholder="SKU" required />
              <select value={productForm.unit} onChange={(event) => setProductForm((state) => ({ ...state, unit: event.target.value }))} className="h-11 rounded-2xl border border-input bg-background px-4 text-sm">
                <option value="piece">piece</option>
                <option value="packet">packet</option>
                <option value="kg">kg</option>
                <option value="liter">liter</option>
              </select>
              <Input type="date" value={productForm.expiry_date} onChange={(event) => setProductForm((state) => ({ ...state, expiry_date: event.target.value }))} />
              <div className="md:col-span-2">
                <Button type="submit">Create product</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="mb-5 text-2xl font-bold">Manage categories</h2>
            <form className="space-y-4" onSubmit={handleCreateCategory}>
              <Input value={categoryForm.name} onChange={(event) => setCategoryForm((state) => ({ ...state, name: event.target.value }))} placeholder="Category name" required />
              <Input value={categoryForm.slug} onChange={(event) => setCategoryForm((state) => ({ ...state, slug: event.target.value }))} placeholder="Slug (optional)" />
              <Textarea value={categoryForm.description} onChange={(event) => setCategoryForm((state) => ({ ...state, description: event.target.value }))} placeholder="Description" />
              <Button type="submit">Add category</Button>
            </form>
            <div className="mt-6 space-y-3">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center justify-between rounded-2xl border border-border p-3">
                  <div>
                    <p className="font-medium">{category.name}</p>
                    <p className="text-sm text-muted-foreground">{category.slug}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={async () => { await deleteCategory(category.slug); await loadAdminData(); }}>
                    Delete
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-bold">Inventory and products</h2>
            {products.map((product) => (
              <div key={product.id} className="flex items-center justify-between rounded-2xl border border-border p-4">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Stock: {product.quantity_in_stock} | SKU: {product.sku}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>{formatCurrency(product.final_price || product.price)}</Badge>
                  <Button variant="ghost" size="sm" onClick={async () => { await deleteProduct(product.slug); await loadAdminData(); }}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-bold">Manage users</h2>
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between rounded-2xl border border-border p-4">
                <div>
                  <p className="font-medium">{user.full_name || user.email}</p>
                  <p className="text-sm text-muted-foreground">
                    {user.email} | {user.role}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await updateUser(user.id, {
                      role: user.role === "customer" ? "staff" : "customer",
                      is_staff: user.role === "customer"
                    });
                    await loadAdminData();
                  }}
                >
                  {user.role === "customer" ? "Promote" : "Demote"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="space-y-4">
          <h2 className="text-2xl font-bold">Manage orders</h2>
          {orders.map((order) => (
            <div key={order.id} className="flex flex-col gap-3 rounded-2xl border border-border p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-medium">{order.order_number}</p>
                <p className="text-sm text-muted-foreground">
                  {order.status} | {formatCurrency(order.total)}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                disabled={order.status === "delivered"}
                onClick={async () => {
                  await markOrderDelivered(order.id);
                  await loadAdminData();
                }}
              >
                Mark delivered
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
