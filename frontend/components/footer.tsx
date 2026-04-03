import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/80 bg-card/70">
      <div className="page-shell grid gap-10 py-14 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold">SmartMart</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Walmart-scale convenience with a polished, modern supermarket experience.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Shop</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            <Link href="/products?category=groceries">Groceries</Link>
            <Link href="/products?category=fruits">Fruits</Link>
            <Link href="/products?category=vegetables">Vegetables</Link>
            <Link href="/products?category=household-products">Household</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Account</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
            <Link href="/orders">Orders</Link>
            <Link href="/profile">Profile</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Support</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            <span>support@smartmart.local</span>
            <span>Daily support: 8 AM - 10 PM</span>
            <span>Warehouse-ready fulfillment</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
