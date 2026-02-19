"use client";

import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  style: string;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-dance-primary transition group">
      <div className="relative aspect-square bg-gray-800">
        {/* Replace with real Image when images are available */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-gray-900/80 px-2 py-1 rounded-full text-sm flex items-center gap-1">
          <Star size={14} className="text-dance-accent fill-dance-accent" />
          {product.rating}
        </div>
        <div className="absolute bottom-2 left-2">
          <span className="bg-dance-primary text-black text-xs font-bold px-2 py-1 rounded uppercase">
            {product.style}
          </span>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-dance-secondary mb-1">{product.brand}</p>
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold">${product.price.toFixed(0)}</span>
          <button className="bg-gray-800 hover:bg-dance-primary hover:text-black p-2 rounded-full transition flex items-center gap-1 text-sm font-semibold">
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}