"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Check, Loader2 } from "lucide-react";

interface FitResult {
  brand: string;
  product: string;
  recommendedSize: string;
  confidence: number;
  reasoning: string;
}

const DANCE_STYLES = ["Ballet", "Contemporary", "Jazz", "Hip-Hop", "Tap", "Ballroom", "Latin"];
const BRANDS = ["Capezio", "Bloch", "Gaynor Minden", "So Danca", "Grishko", "Freed", "Supadance"];

export function FitCalculator({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<FitResult[]>([]);

  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    danceStyles: [] as string[],
    shoeSizeEU: "",
    preferredBrands: [] as string[],
  });

  const toggleStyle = (style: string) => {
    setFormData(prev => ({
      ...prev,
      danceStyles: prev.danceStyles.includes(style)
        ? prev.danceStyles.filter(s => s !== style)
        : [...prev.danceStyles, style]
    }));
  };

  const toggleBrand = (brand: string) => {
    setFormData(prev => ({
      ...prev,
      preferredBrands: prev.preferredBrands.includes(brand)
        ? prev.preferredBrands.filter(b => b !== brand)
        : [...prev.preferredBrands, brand]
    }));
  };

  const simulateFitPrediction = async () => {
    setLoading(true);
    // Simulate API call to AI fit engine
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock results based on inputs
    const mockResults: FitResult[] = [
      {
        brand: "Capezio",
        product: "C633 Jazz Shoe",
        recommendedSize: formData.shoeSizeEU || "42",
        confidence: 94,
        reasoning: `Based on your ${formData.height}cm height and ${formData.danceStyles.join(", ")} focus, Capezio's sizing runs true to EU standard. ${formData.shoeSizeEU ? "Your reported EU size fits perfectly." : "Our model estimates EU 42 based on population averages for your profile."}`
      },
      {
        brand: "Bloch",
        product: "Emerge Leotard",
        recommendedSize: formData.height && parseInt(formData.height) > 170 ? "M" : "S",
        confidence: 87,
        reasoning: `Bloch leotards have a slightly tighter cut. ${formData.height && parseInt(formData.height) > 170 ? "At your height, we recommend Medium for comfort." : "Your profile suggests Small would provide optimal mobility without excess fabric."}`
      },
    ];

    setResults(mockResults);
    setLoading(false);
    setStep(3);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-dance-primary">AI Fit Engine</h2>

      {/* Step 1: Measurements */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <p className="text-gray-300">
            Let our AI predict your perfect size across dancewear brands. All measurements are optional but improve accuracy.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Height (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dance-primary focus:border-transparent"
                placeholder="e.g., 170"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Weight (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dance-primary focus:border-transparent"
                placeholder="e.g., 60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">EU Shoe Size (optional)</label>
              <input
                type="number"
                value={formData.shoeSizeEU}
                onChange={(e) => setFormData(prev => ({ ...prev, shoeSizeEU: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-dance-primary focus:border-transparent"
                placeholder="e.g., 39"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">Primary Dance Styles</label>
            <div className="flex flex-wrap gap-2">
              {DANCE_STYLES.map(style => (
                <button
                  key={style}
                  onClick={() => toggleStyle(style)}
                  className={`px-4 py-2 rounded-full border transition ${
                    formData.danceStyles.includes(style)
                      ? "bg-dance-primary border-dance-primary text-black"
                      : "border-gray-700 hover:border-dance-primary"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">Preferred Brands (optional)</label>
            <div className="flex flex-wrap gap-2">
              {BRANDS.map(brand => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  className={`px-4 py-2 rounded-full border transition ${
                    formData.preferredBrands.includes(brand)
                      ? "bg-dance-secondary border-dance-secondary text-black"
                      : "border-gray-700 hover:border-dance-secondary"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full bg-dance-primary text-black font-bold py-4 rounded-xl hover:opacity-90 transition"
          >
            Continue to Analysis
          </button>
        </motion.div>
      )}

      {/* Step 2: Confirmation */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center space-y-6"
        >
          <div className="bg-gray-800 rounded-xl p-6 space-y-4">
            <h3 className="text-xl font-semibold">Review your profile</h3>
            <div className="text-left space-y-2 text-gray-300">
              <p><span className="text-dance-secondary">Height:</span> {formData.height || "Not provided"} cm</p>
              <p><span className="text-dance-secondary">Weight:</span> {formData.weight || "Not provided"} kg</p>
              <p><span className="text-dance-secondary">Shoe Size:</span> {formData.shoeSizeEU || "Not provided"} EU</p>
              <p><span className="text-dance-secondary">Dance Styles:</span> {formData.danceStyles.join(", ") || "None selected"}</p>
              <p><span className="text-dance-secondary">Preferred Brands:</span> {formData.preferredBrands.join(", ") || "None selected"}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 border border-gray-700 py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Back
            </button>
            <button
              onClick={simulateFitPrediction}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-dance-primary to-dance-secondary font-bold py-3 rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Analyzing...
                </>
              ) : (
                "Run AI Fit Prediction"
              )}
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 3: Results */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-dance-primary mb-2">Your Perfect Sizes</h3>
            <p className="text-gray-400">AI-powered size recommendations based on your dancer profile</p>
          </div>

          <div className="space-y-4">
            {results.map((result, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-800 border border-gray-700 rounded-xl p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg">{result.brand}</h4>
                    <p className="text-gray-400">{result.product}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-dance-accent">{result.recommendedSize}</div>
                    <div className="text-sm text-gray-400">Recommended size</div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Confidence</span>
                    <span className="text-dance-primary">{result.confidence}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-dance-primary to-dance-secondary h-2 rounded-full"
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>
                <p className="text-gray-300 text-sm">{result.reasoning}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 text-sm text-gray-400">
            <div className="flex items-start gap-2">
              <Check className="text-dance-primary mt-1" size={18} />
              <p>
                <strong className="text-white">Prediction Methodology:</strong> Our AI analyzes thousands of fit reviews, dancer body measurements, and brand-specific sizing patterns. Confidence scores reflect data availability for your specific profile.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 border border-gray-700 py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Start Over
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-dance-primary font-bold py-3 rounded-xl hover:opacity-90 transition"
            >
              Shop with Confidence
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}