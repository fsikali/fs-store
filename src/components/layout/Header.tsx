"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  ChevronDown,
  Heart,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/products" },
  { name: "Categories", href: "/categories" },
  { name: "Deals", href: "/deals" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

      {/* Announcement Bar */}
      <div className="bg-slate-900 px-4 py-2 text-center text-xs font-medium text-white">
        Discover great products at great prices.
      </div>

      {/* Main Header */}
      <div className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>

          {/* Brand */}
          <Link
            href="/"
            aria-label="FSStore homepage"
            className="shrink-0 text-2xl font-extrabold tracking-tight text-slate-900"
          >
            FS<span className="text-emerald-600">Store</span>
          </Link>

          {/* Desktop Search */}
          <form
            action="/products"
            method="GET"
            role="search"
            className="hidden max-w-xl flex-1 lg:block"
          >
            <div className="flex items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 transition focus-within:border-emerald-600 focus-within:bg-white">
              <Search
                size={20}
                className="ml-4 shrink-0 text-slate-400"
                aria-hidden="true"
              />

              <input
                type="search"
                name="search"
                placeholder="Search for products, brands and more..."
                aria-label="Search products"
                className="w-full bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                className="bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Search
              </button>
            </div>
          </form>

          {/* Header Actions */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* Account */}
            <Link
              href="/account"
              className="hidden items-center gap-2 text-slate-700 transition hover:text-emerald-600 sm:flex"
            >
              <UserRound size={22} strokeWidth={1.8} />

              <span className="hidden text-sm font-medium xl:block">
                Account
              </span>
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden text-slate-700 transition hover:text-emerald-600 sm:block"
            >
              <Heart size={22} strokeWidth={1.8} />
            </Link>

            {/* Shopping Cart */}
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative flex items-center gap-2 text-slate-700 transition hover:text-emerald-600"
            >
              <ShoppingCart size={23} strokeWidth={1.8} />

              <span className="hidden text-sm font-medium xl:block">
                Cart
              </span>

              {/* Cart Count - Connect to cart state later */}
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav
        aria-label="Main navigation"
        className="hidden lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-9 px-4 py-3 sm:px-6 lg:px-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-emerald-600"
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/products?sort=popular"
            className="ml-auto flex items-center gap-1 text-sm font-medium text-slate-600 transition hover:text-emerald-600"
          >
            Popular Products
            <ChevronDown size={15} />
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          {/* Mobile Search */}
          <form
            action="/products"
            method="GET"
            role="search"
            className="mb-4 flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3"
          >
            <Search size={19} className="text-slate-400" />

            <input
              type="search"
              name="search"
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />
          </form>

          {/* Navigation Links */}
          <div className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-slate-100 py-3 text-sm font-medium text-slate-700 hover:text-emerald-600"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-slate-100 py-3 text-sm font-medium text-slate-700 hover:text-emerald-600"
            >
              My Account
            </Link>

            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-slate-700 hover:text-emerald-600"
            >
              My Wishlist
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

