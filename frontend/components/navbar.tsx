"use client";

import { Menu, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useCartStore } from "@/store/cart-store";

import { SearchBar } from "@/components/search-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/orders", label: "Orders" },
  { href: "/profile", label: "Profile" }
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, isHydrated } = useAuthStore();
  const { cart, toggleCart } = useCartStore();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="page-shell flex flex-col gap-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary px-3 py-2 text-lg font-black tracking-tight text-primary-foreground">
              SM
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight">SmartMart</p>
              <p className="text-xs text-muted-foreground">Daily essentials, delivered smarter</p>
            </div>
          </Link>
          <div className="hidden max-w-2xl flex-1 md:block">
            <SearchBar />
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Button variant="outline" size="icon" onClick={() => toggleCart(true)} aria-label="Open cart">
              <ShoppingCart className="h-4 w-4" />
            </Button>
            {isHydrated && user ? (
              <>
                {["admin", "staff"].includes(user.role) ? (
                  <Button variant="secondary" onClick={() => router.push("/admin")}>
                    Admin
                  </Button>
                ) : null}
                <Button variant="outline" onClick={() => router.push("/profile")}>
                  {user.first_name || "Account"}
                </Button>
                <Button onClick={() => { setMenuOpen(false); logout(); }}>Logout</Button>
              </>
            ) : (
              <Button onClick={() => router.push("/login")}>Login</Button>
            )}
          </div>
          <Button variant="outline" size="icon" className="md:hidden" onClick={() => setMenuOpen((value) => !value)}>
            <Menu className="h-4 w-4" />
          </Button>
        </div>
        <div className="md:hidden">
          <SearchBar compact />
        </div>
        <nav
          className={cn(
            "flex flex-col gap-3 rounded-3xl border border-border/70 bg-card p-4 md:flex md:flex-row md:items-center md:justify-between md:border-none md:bg-transparent md:p-0",
            menuOpen ? "flex" : "hidden md:flex"
          )}
        >
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === link.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>Cart items: {cart?.total_items || 0}</span>
            <span className="hidden md:inline">Fast delivery slots open today</span>
            <Button variant="ghost" size="sm" onClick={() => toggleCart(true)}>
              <User className="mr-2 h-4 w-4" />
              Quick cart
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
