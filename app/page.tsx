"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Shirt, Footprints, ShoppingBag, ArrowRight } from "lucide-react";
import { FitCalculator } from "@/components/FitCalculator";
import { ProductGrid } from "@/components/ProductGrid";

export default function Home() {
  const [showFitCalculator, setShowFitCalculator] = useState(false);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-dance-primary via-dance-secondary to-dance-accent">
          DanceWearHub
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
          Agentic Commerce for Dancewear. <span className="text-dance-primary">AI Stylist.</span> <span className="text-dance-secondary">Perfect Fit Engine.</span> Zero returns.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setShowFitCalculator(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-dance-primary to-dance-secondary px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition"
          >
            <Sparkles size={20} />
            Try AI Fit Engine
            <ArrowRight size={20} />
          </button>
          <button className="flex items-center gap-2 border-2 border-dance-accent px-8 py-4 rounded-full font-semibold text-lg hover:bg-dance-accent hover:text-black transition">
            <ShoppingBag size={20} />
            Shop Collections
          </button>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-8 mb-20"
      >
        <FeatureCard
          icon={<Shirt size={40} />}
          title="Fit Intelligence"
          description="AI analyzes your measurements, dance style, and brand quirks to predict the exact size you need across 50+ brands."
        />
        <FeatureCard
          icon={<Sparkles size={40} />}
          title="Agent Stylist"
          description="Describe your performance theme, budget, and style. Our agent curates complete outfits with confidence scores."
        />
        <FeatureCard
          icon={<Footprints size={40} />}
          title="Performance Ready"
          description="Only items that allow full splits, jumps, and turns. Fabric stretch and cut validated for your dance genre."
        />
      </motion.section>

      {/* Product Preview */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
        <ProductGrid />
      </section>

      {/* Fit Calculator Modal */}
      {showFitCalculator && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
            <button
              onClick={() => setShowFitCalculator(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            <FitCalculator onClose={() => setShowFitCalculator(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center"
    >
      <div className="text-dance-primary mb-4 flex justify-center">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}