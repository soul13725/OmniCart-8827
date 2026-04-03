export interface Address {
  full_name: string;
  phone_number: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface OrderItem {
  id: number;
  product_name: string;
  sku: string;
  quantity: number;
  unit_price: string;
  total_price: string;
}

export interface Order {
  id: number;
  order_number: string;
  status: string;
  payment_status: string;
  subtotal: string;
  tax: string;
  shipping_fee: string;
  total: string;
  shipping_address: Address;
  billing_address: Address;
  notes: string;
  placed_at: string;
  items: OrderItem[];
}

export interface Payment {
  id: number;
  order_number: string;
  method: string;
  status: string;
  amount: string;
  currency: string;
  transaction_id?: string;
}

export interface OrderPayload {
  shipping_address: Address;
  billing_address: Address;
  payment_method: string;
  notes?: string;
}

export interface DashboardSummary {
  users_count: number;
  products_count: number;
  orders_count: number;
  revenue_total: string;
  category_counts: Array<{ name: string; product_count: number }>;
  top_products: Array<{ name: string; quantity_in_stock: number; rating: number }>;
}
