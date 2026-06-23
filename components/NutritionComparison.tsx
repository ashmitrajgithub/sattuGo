"use client";

import { motion } from "framer-motion";

interface ComparisonItem {
  label: string;
  sattuValue: string;
  sattuPercent: number;
  wheyValue: string;
  wheyPercent: number;
  energyValue: string;
  energyPercent: number;
}

export default function NutritionComparison() {
  const nutrients: ComparisonItem[] = [
    {
      label: "Protein Content (per bottle)",
      sattuValue: "25g (Pure Chana)",
      sattuPercent: 100,
      wheyValue: "20g (Processed Whey)",
      wheyPercent: 80,
      energyValue: "0g (Sugar Only)",
      energyPercent: 5,
    },
    {
      label: "Dietary Fiber (Digestion support)",
      sattuValue: "9g (High Fiber)",
      sattuPercent: 100,
      wheyValue: "0.5g (Zero Fiber)",
      wheyPercent: 8,
      energyValue: "0g (Zero Fiber)",
      energyPercent: 5,
    },
    {
      label: "Purity Index (No chemicals)",
      sattuValue: "100% Natural",
      sattuPercent: 100,
      wheyValue: "35% (Contains thickeners)",
      wheyPercent: 35,
      energyValue: "10% (Synthetic taurine/caffeine)",
      energyPercent: 10,
    },
    {
      label: "Gut Digestibility Rating",
      sattuValue: "98% (Cooling & alkaline)",
      sattuPercent: 98,
      wheyValue: "55% (Bloating/Lactose issues)",
      wheyPercent: 55,
      energyValue: "20% (Acidic/Crash prone)",
      energyPercent: 20,
    },
  ];

  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute right-[-15%] bottom-[-15%] w-96 h-96 bg-forest/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-forest bg-forest/10 px-4 py-1.5 rounded-full"
          >
            Nutrition Breakdown
          </motion.span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-dark mt-4 uppercase leading-tight">
            SATTUGO VS THE <span className="text-saffron">REST</span>
          </h2>
          <p className="text-sm sm:text-base text-dark/70 font-medium mt-6">
            Compare the macros. SattuGo delivers cleaner protein, more fiber, and 100% natural digestibility without bloating or crashes.
          </p>
        </div>

        {/* Comparison Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {nutrients.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="font-display text-xl sm:text-2xl font-black text-dark uppercase tracking-wide mb-6">
                {item.label}
              </h3>

              {/* SattuGo Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold uppercase mb-1">
                  <span className="text-saffron">SattuGo</span>
                  <span className="text-saffron">{item.sattuValue}</span>
                </div>
                <div className="h-4 w-full bg-cream/80 rounded-full overflow-hidden border border-saffron/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.sattuPercent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-saffron rounded-full glow-saffron"
                  />
                </div>
              </div>

              {/* Whey Shake Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-dark/60 uppercase mb-1">
                  <span>Regular Protein Shake</span>
                  <span>{item.wheyValue}</span>
                </div>
                <div className="h-4 w-full bg-cream/80 rounded-full overflow-hidden border border-border/30">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.wheyPercent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="h-full bg-dark/40 rounded-full"
                  />
                </div>
              </div>

              {/* Energy Drink Bar */}
              <div>
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-dark/60 uppercase mb-1">
                  <span>Standard Energy Drink</span>
                  <span>{item.energyValue}</span>
                </div>
                <div className="h-4 w-full bg-cream/80 rounded-full overflow-hidden border border-border/30">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.energyPercent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                    className="h-full bg-dark/20 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
