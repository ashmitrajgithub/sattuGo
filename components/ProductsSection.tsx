"use client";

import { useApp } from "@/lib/AppContext";
import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  tag: string;
  emoji: string;
  image: string;
  description: string;
  protein: string;
  calories: string;
  fiber: string;
  colorGradient: string;
  badgeStyle: string;
  glowColor: string;
}

export default function ProductsSection() {
  const { addToCart } = useApp();

  const products: Product[] = [
    {
      id: "mango-twist",
      name: "Mango Twist",
      price: 119,
      tag: "Bestseller",
      emoji: "🥭",
      image: "/images/mango_twist_bottle.png",
      description: "Vibrant ripe mango pulp blended with premium roasted chana for a refreshing tropical punch.",
      protein: "25g",
      calories: "180 kcal",
      fiber: "8g",
      colorGradient: "from-[#F2A727] to-[#E8621A]",
      badgeStyle: "bg-saffron text-cream border-transparent shadow-md",
      glowColor: "bg-[#E8621A]/20",
    },
    {
      id: "classic-sattu",
      name: "Classic Sattu",
      price: 99,
      tag: "OG Classic",
      emoji: "🌾",
      image: "/images/classic_sattu_bottle.png",
      description: "The authentic recipe with roasted black salt, toasted cumin, mint, and a splash of fresh lemon.",
      protein: "25g",
      calories: "160 kcal",
      fiber: "9g",
      colorGradient: "from-[#A17E4C] to-[#5C4017]",
      badgeStyle: "bg-gold text-dark border-transparent shadow-md",
      glowColor: "bg-[#A17E4C]/25",
    },
    {
      id: "kesar-badam",
      name: "Kesar Badam",
      price: 129,
      tag: "New Launch",
      emoji: "🥛",
      image: "/images/kesar_badam_bottle.png",
      description: "Premium California almond milk paste infused with pure hand-picked Kashmiri saffron strands.",
      protein: "25g",
      calories: "210 kcal",
      fiber: "7g",
      colorGradient: "from-[#E8621A] to-[#F2A727]",
      badgeStyle: "bg-cream text-dark border-transparent shadow-md",
      glowColor: "bg-[#F2A727]/20",
    },
  ];

  return (
    <section id="products" className="py-32 bg-dark text-cream relative overflow-hidden">
      {/* Decorative background spotlights */}
      <div className="absolute top-[20%] left-[-15%] w-[40rem] h-[40rem] bg-saffron/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-15%] w-[40rem] h-[40rem] bg-forest/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-saffron bg-saffron/10 px-4.5 py-1.5 rounded-full border border-saffron/20"
          >
            Explore the Flavors
          </motion.span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-cream mt-4 uppercase leading-tight">
            OUR READY-TO-DRINK <span className="text-saffron">RANGE</span>
          </h2>
          <p className="text-xs sm:text-sm text-cream/70 font-semibold mt-6 max-w-xl mx-auto leading-relaxed">
            Fuel up with our three curated profiles. Rich in fiber, packed with pure protein, and crafted for modern performance.
          </p>
        </div>

        {/* 3 Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="bg-[#1f1f1f] rounded-3xl border border-white/5 flex flex-col justify-between overflow-hidden group hover:border-saffron/40 hover:shadow-3xl transition-all duration-300 relative h-full min-h-[520px]"
            >
              {/* Card Banner Background */}
              <div className={`h-44 w-full bg-gradient-to-tr ${product.colorGradient} relative p-6 flex justify-between items-start`}>
                <Badge className={`px-3 py-1 font-bold uppercase text-[9px] tracking-widest ${product.badgeStyle}`}>
                  {product.tag}
                </Badge>
                
                {/* Floating Emoji */}
                <span className="text-3xl animate-float block drop-shadow-lg select-none">
                  {product.emoji}
                </span>
              </div>

              {/* Product Bottle Mockup Spotlight & Overlap */}
              <div className="relative -mt-24 h-48 w-full flex justify-center items-center">
                {/* Spotlight background radial glow */}
                <div className={`absolute w-36 h-36 rounded-full ${product.glowColor} filter blur-xl group-hover:scale-125 transition-transform duration-300`}></div>
                
                <div className="relative w-44 h-44 group-hover:scale-105 transition-transform duration-300 z-10">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.6)]"
                    sizes="176px"
                  />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between mb-2.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-wide">
                      {product.name}
                    </h3>
                    <span className="text-xl sm:text-2xl font-black text-gold">
                      ₹{product.price}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-cream/70 font-semibold leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>

                {/* Product Macros */}
                <div>
                  <div className="grid grid-cols-3 gap-2 py-3 px-4 bg-dark/60 rounded-2xl text-center border border-white/5 mb-6 text-xs font-semibold">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-cream/40 uppercase">Protein</span>
                      <span className="text-sm font-black text-saffron">{product.protein}</span>
                    </div>
                    <div className="flex flex-col border-x border-white/5">
                      <span className="text-[9px] text-cream/40 uppercase">Energy</span>
                      <span className="text-sm font-black text-gold">{product.calories}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-cream/40 uppercase">Fiber</span>
                      <span className="text-sm font-black text-forest-green">{product.fiber}</span>
                    </div>
                  </div>

                  {/* Add To Cart Button */}
                  <div className="relative overflow-hidden h-12 w-full rounded-xl">
                    <button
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
                      className="absolute inset-0 w-full h-full bg-saffron text-cream font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 transition-all duration-300 hover:bg-saffron/90 glow-saffron-hover cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
