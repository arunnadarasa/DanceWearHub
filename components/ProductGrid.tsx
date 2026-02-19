"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { ProductCard } from "./ProductCard";

const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Capezio Energeticks Jazz Shoes",
    brand: "Capezio",
    price: 65.00,
    image: "https://placehold.co/400x400/1a1a2e/FF6B9D?text=Jazz+Shoe",
    rating: 4.8,
    category: "shoes",
    style: "jazz"
  },
  {
    id: "2",
    name: "Bloch Synchrony Leotard",
    brand: "Bloch",
    price: 48.00,
    image: "https://placehold.co/400x400/1a1a2e/6B9DFF?text=Leotard",
    rating: 4.6,
    category: "leotards",
    style: "ballet"
  },
  {
    id: "3",
    name: "Grishko Novetisk Pointe Shoes",
    brand: "Grishko",
    price: 105.00,
    image: "https://placehold.co/400x400/1a1a2e/FFD93D?text=Pointe+Shoes",
    rating: 4.9,
    category: "shoes",
    style: "ballet"
  },
  {
    id: "4",
    name: "So Danca Stretch Footed Tights",
    brand: "So Danca",
    price: 18.00,
    image: "https://placehold.co/400x400/1a1a2e/FF6B9D?text=Tights",
    rating: 4.7,
    category: "tights",
    style: "all"
  },
  {
    id: "5",
    name: "Freed Anatomic Pointe Shoes",
    brand: "Freed",
    price: 110.00,
    image: "https://placehold.co/400x400/1a1a2e/6B9DFF?text=Freed+Pointe",
    rating: 4.9,
    category: "shoes",
    style: "ballet"
  },
  {
    id: "6",
    name: "Gaynor Minden Pointe Shoes",
    brand: "Gaynor Minden",
    price: 155.00,
    image: "https://placehold.co/400x400/1a1a2e/FFD93D?text=Gaynor+Minden",
    rating: 4.8,
    category: "shoes",
    style: "ballet"
  },
];

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {MOCK_PRODUCTS.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}