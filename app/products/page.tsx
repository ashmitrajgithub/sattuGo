

"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/lib/AppContext";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  name: string;
  price: number;
  tag: string;
  emoji: string;
  image: string;
  description: string;
  category: "savory" | "sweet";
  protein: string;
  calories: string;
  fiber: string;
  ingredients: string[];
  colorGradient: string;
  badgeStyle: string;
}

export default function ProductsPage() {
  const { addToCart } = useApp();
  const [filter, setFilter] = useState<"all" | "savory" | "sweet">("all");

  const products: Product[] = [
    {
      id: "mango-twist",
      name: "Mango Twist",
      price: 119,
      tag: "Bestseller",
      emoji: "🥭",
      image: "/images/mango_twist_bottle.png",
      description: "Vibrant ripe Alphonso mango pulp blended with premium roasted chana for a refreshing tropical kick.",
      category: "sweet",
      protein: "25g",
      calories: "180 kcal",
      fiber: "8g",
      ingredients: ["Roasted Bengal Gram", "Alphonso Mango Pulp", "Organic Jaggery", "Cardamom", "Purified Water"],
      colorGradient: "from-[#F2A727] to-[#E8621A]",
      badgeStyle: "bg-saffron text-cream border-transparent",
    },
    {
      id: "classic-sattu",
      name: "Classic Sattu",
      price: 99,
      tag: "OG Classic",
      emoji: "🌾",
      image: "/images/classic_sattu_bottle.png",
      description: "The traditional savory recipe with black salt, toasted cumin, mint leaves, and a splash of fresh lemon juice.",
      category: "savory",
      protein: "25g",
      calories: "160 kcal",
      fiber: "9g",
      ingredients: ["Roasted Bengal Gram", "Pink Himalayan Salt", "Toasted Cumin", "Dry Mint Powder", "Fresh Lemon Extract", "Water"],
      colorGradient: "from-[#A17E4C] to-[#5C4017]",
      badgeStyle: "bg-gold text-dark border-transparent",
    },
    {
      id: "kesar-badam",
      name: "Kesar Badam",
      price: 129,
      tag: "New Launch",
      emoji: "🥛",
      image: "/images/kesar_badam_bottle.png",
      description: "Premium almond paste infused with hand-picked Kashmiri saffron strands. A rich, healthy shake alternative.",
      category: "sweet",
      protein: "25g",
      calories: "210 kcal",
      fiber: "7g",
      ingredients: ["Roasted Bengal Gram", "California Almond Milk", "Kashmiri Saffron", "Jaggery Syrup", "Cardamom", "Water"],
      colorGradient: "from-[#E8621A] to-[#F2A727]",
      badgeStyle: "bg-cream text-dark border-transparent",
    },
  ];

  const filteredProducts = products.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <>
      <Navbar />
      <div className="bg-cream min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-5xl sm:text-7xl font-black text-dark uppercase tracking-tight">
              FLAVOR <span className="text-saffron">LAB</span>
            </h1>
            <p className="text-sm sm:text-base text-dark/70 font-semibold mt-4 leading-relaxed">
              Explore our range of 100% natural, ready-to-drink Sattu protein beverages. Filter by your preference and experience authentic Bihari power.
            </p>
          </div>

          {/* Filter Navigation Tabs */}
          <div className="flex justify-center space-x-3 mb-12 select-none">
            {(["all", "savory", "sweet"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-dark text-cream shadow-md"
                    : "bg-white border border-border/40 text-dark/60 hover:text-dark hover:border-dark/30"
                }`}
              >
                {cat === "all" ? "All Flavors" : cat === "savory" ? "Savory (Traditional)" : "Sweet (Premium)"}
              </button>
            ))}
          </div>

          {/* Catalog list */}
          <motion.div
            layout
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={product.id}
                  className="bg-white rounded-3xl border border-border/30 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Gradient Banner */}
                  <div className={`h-36 w-full bg-gradient-to-br ${product.colorGradient} relative p-6 flex justify-between items-start`}>
                    <Badge className={`px-3 py-1 font-bold uppercase text-[9px] tracking-widest ${product.badgeStyle}`}>
                      {product.tag}
                    </Badge>
                    <span className="text-3xl animate-float block drop-shadow-md select-none">
                      {product.emoji}
                    </span>
                  </div>

                  {/* Bottle Mockup overlap */}
                  <div className="relative -mt-20 h-40 w-full flex justify-center items-center">
                    <div className="relative w-36 h-36">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)]"
                        sizes="144px"
                      />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between mb-2">
                        <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-dark">
                          {product.name}
                        </h2>
                        <span className="text-xl sm:text-2xl font-black text-saffron">
                          ₹{product.price}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-dark/70 font-semibold leading-relaxed mb-6">
                        {product.description}
                      </p>

                      {/* Ingredients list */}
                      <div className="mb-6">
                        <h4 className="text-[10px] uppercase font-bold text-dark/40 tracking-wider mb-2">
                          Ingredients
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {product.ingredients.map((ing) => (
                            <span
                              key={ing}
                              className="text-[10px] font-bold text-dark/80 bg-cream/50 px-2 py-0.5 rounded border border-border/30"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Macros & Purchase Button */}
                    <div>
                      <div className="grid grid-cols-3 gap-1 py-2 px-3 bg-cream/40 border border-border/30 rounded-xl text-center text-xs font-semibold mb-6">
                        <div className="flex flex-col">
                          <span className="text-[9px] text-dark/40 uppercase">Protein</span>
                          <span className="text-xs font-black text-saffron">{product.protein}</span>
                        </div>
                        <div className="flex flex-col border-x border-border/20">
                          <span className="text-[9px] text-dark/40 uppercase">Energy</span>
                          <span className="text-xs font-black text-dark">{product.calories}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-dark/40 uppercase">Fiber</span>
                          <span className="text-xs font-black text-forest">{product.fiber}</span>
                        </div>
                      </div>

                      <Button
                        onClick={() =>
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            flavor: product.tag,
                            color: product.colorGradient,
                          })
                        }
                        className="w-full bg-saffron hover:bg-saffron/90 text-cream font-bold uppercase tracking-wider text-xs py-3.5 rounded-xl glow-saffron-hover h-auto flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
