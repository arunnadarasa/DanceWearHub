"use client";

import Link from "next/link";
import { ShoppingBag, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-dance-primary">
            DanceWearHub
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="hover:text-dance-primary transition">Shop</Link>
            <Link href="/fit-engine" className="hover:text-dance-primary transition">Fit Engine</Link>
            <Link href="/stylist" className="hover:text-dance-primary transition">AI Stylist</Link>
            <Link href="/group-orders" className="hover:text-dance-primary transition">Group Orders</Link>
            <button className="bg-dance-primary px-6 py-2 rounded-full font-semibold hover:scale-105 transition">
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
            <div className="flex flex-col gap-4">
              <Link href="/shop" className="hover:text-dance-primary transition">Shop</Link>
              <Link href="/fit-engine" className="hover:text-dance-primary transition">Fit Engine</Link>
              <Link href="/stylist" className="hover:text-dance-primary transition">AI Stylist</Link>
              <Link href="/group-orders" className="hover:text-dance-primary transition">Group Orders</Link>
              <button className="bg-dance-primary px-6 py-2 rounded-full font-semibold w-fit">
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}