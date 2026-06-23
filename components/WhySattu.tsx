"use client";

import { motion } from "framer-motion";
import { Dumbbell, History, Zap, Leaf } from "lucide-react";

export default function WhySattu() {
  const cards = [
    {
      icon: <Dumbbell className="w-7 h-7 text-saffron" />,
      title: "25g Pure Protein",
      description: "Power of slow-roasted chana, containing high-quality, easily digestible plant protein. No artificial whey, no gut bloating.",
    },
    {
      icon: <History className="w-7 h-7 text-saffron" />,
      title: "Ancient Superfood",
      description: "Based on a 5,000-year-old traditional Indian recipe. Clean energy trusted by warriors, farmers, and modern hustlers.",
    },
    {
      icon: <Zap className="w-7 h-7 text-saffron" />,
      title: "Instant Energy",
      description: "Packed with complex, slow-release carbohydrates that fuel your body for hours. Stable energy with zero sugar crashes.",
    },
    {
      icon: <Leaf className="w-7 h-7 text-saffron" />,
      title: "Zero Chemicals",
      description: "Absolutely clean. 100% free from chemical preservatives, synthetic fillers, emulsifiers, or artificial flavorings.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 15
      }
    },
  };

  return (
    <section id="why-sattu" className="py-32 bg-cream relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute right-[-10%] top-[10%] w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute left-[-10%] bottom-[10%] w-96 h-96 bg-saffron/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-forest bg-forest/10 px-4.5 py-1.5 rounded-full"
          >
            Power of Tradition
          </motion.span>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-dark mt-4 leading-tight uppercase">
            WHY DITCH WHEY FOR{" "}
            <span className="relative inline-block px-2.5 py-0.5 text-cream z-10">
              SATTU?
              <motion.span
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 bg-saffron -z-10 transform -rotate-1 rounded-sm shadow-md"
              ></motion.span>
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-dark/70 font-semibold mt-6 max-w-xl mx-auto leading-relaxed">
            Western protein powders are heavily processed and chemical-laden. Sattu is India's original clean fuel—organic, cooling, and nutrient-dense.
          </p>
        </div>

        {/* 2x2 Grid of Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white/40 backdrop-blur-md border border-border/60 p-8 rounded-3xl hover:bg-white hover:shadow-2xl hover:border-saffron/30 transition-all duration-300 flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 relative group cursor-default"
            >
              {/* Icon Container */}
              <div className="p-4 bg-saffron/10 rounded-2xl group-hover:bg-saffron group-hover:text-cream text-saffron transition-all duration-300 shrink-0 shadow-sm">
                {card.icon}
              </div>

              {/* Card content */}
              <div className="flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-black text-dark uppercase tracking-wide group-hover:text-saffron transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-dark/60 font-semibold mt-2.5 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
