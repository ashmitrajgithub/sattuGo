"use client";

import { motion } from "framer-motion";

export default function MarqueeTicker() {
  const marqueeItems = [
    "Pure Chana Sattu",
    "25g Protein",
    "No Added Sugar",
    "Made in Bihar",
    "Gluten Free",
    "100% Vegan",
    "Ancient Superfood",
    "Ditch Chemical Whey",
    "Zero Preservatives",
  ];

  // Repeat the list to create a seamless looping scroll
  const itemsList = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full bg-saffron overflow-hidden py-4 sm:py-5 border-y-2 border-dark/10 select-none">
      <motion.div
        className="flex whitespace-nowrap gap-8 sm:gap-12"
        animate={{
          x: ["0%", "-33.333%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 25,
        }}
      >
        {itemsList.map((item, index) => (
          <div key={index} className="flex items-center space-x-6 sm:space-x-8">
            <span className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold uppercase tracking-wider text-cream">
              {item}
            </span>
            <span className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-gold inline-block"></span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
