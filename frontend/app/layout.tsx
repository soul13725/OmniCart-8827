import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";

import { CartDrawer } from "@/components/cart-drawer";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { AppProviders } from "@/components/providers/app-providers";

import "@/app/globals.css";

const headingFont = Manrope({
  subsets: ["latin"],
  variable: "--font-heading"
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "SmartMart",
  description: "A production-ready Walmart-style supermarket platform built with Next.js and Django."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans`}>
        <AppProviders>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </AppProviders>
      </body>
    </html>
  );
}
