"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Landmark, Flame, ShieldAlert, Sparkles } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function StoryPage() {
  const events: TimelineEvent[] = [
    {
      year: "The Origin",
      title: "Bihar's Golden Crop",
      description: "Our story begins in the fertile Indo-Gangetic plains of Bihar. We source our Bengal Gram (chana) from local organic farmers who grow it in mineral-rich, clay soil—producing chana with exceptional nutrient densities.",
      icon: <Landmark className="w-6 h-6 text-cream" />,
    },
    {
      year: "The Art",
      title: "Sand-Roasted Bhatti kilns",
      description: "We don't use high-temperature industrial pulverizers. Our chana is roasted slowly in traditional iron pans filled with clean sand using clay kilns. This locks in the alkaline nature, protein structures, and earthy aroma.",
      icon: <Flame className="w-6 h-6 text-cream" />,
    },
    {
      year: "The Problem",
      title: "Ditching Processed Whey",
      description: "In a market flooded with synthetic whey powder, bloating emulsifiers, and artificial chemical sweeteners, we set out to create an alternative. We wanted to bring India's original clean superfood back into daily life.",
      icon: <ShieldAlert className="w-6 h-6 text-cream" />,
    },
    {
      year: "The Future",
      title: "Desi Power. Modern Life.",
      description: "SattuGo was born. Authentically roasted and ground Sattu, mixed with fresh spices or natural fruits, packaged in premium glass bottles. High protein, clean energy, and completely ready-to-drink anywhere, anytime.",
      icon: <Sparkles className="w-6 h-6 text-cream" />,
    },
  ];

  return (
    <>
      <Navbar />
      <div className="bg-cream min-h-screen py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header block */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-bold uppercase tracking-widest text-forest bg-forest/10 px-4 py-1.5 rounded-full"
            >
              Our Heritage & Mission
            </motion.span>
            <h1 className="font-display text-5xl sm:text-7xl font-black text-dark mt-4 uppercase leading-tight">
              BIHAR KI MAATI <span className="text-saffron">SE</span>
            </h1>
            <p className="text-sm sm:text-base text-dark/70 font-semibold mt-6 leading-relaxed">
              Dating back 5000 years, Sattu was the staple fuel of ancient Indian travelers. We are bridging the gap between old-world wisdom and modern performance.
            </p>
          </div>

          {/* Timeline Layout */}
          <div className="relative max-w-4xl mx-auto mt-16">
            {/* Center Vertical Line */}
            <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-saffron/30 z-0"></div>

            <div className="space-y-16">
              {events.map((event, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className={`flex flex-col md:flex-row items-start relative z-10 ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Circle Node Icon */}
                    <div className="absolute left-[20px] md:left-1/2 md:-ml-10 w-10 h-10 rounded-full bg-forest border-4 border-cream flex items-center justify-center shadow-md shrink-0 z-20">
                      {event.icon}
                    </div>

                    {/* Content Card */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
                      className={`ml-16 md:ml-0 w-[calc(100%-4rem)] md:w-[45%] bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 relative ${
                        isEven ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      {/* Decorative Label */}
                      <span className="text-xs font-bold text-saffron uppercase tracking-widest block mb-2">
                        {event.year}
                      </span>
                      
                      <h3 className="font-display text-2xl font-black text-dark uppercase tracking-wide mb-3">
                        {event.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-dark/60 font-semibold leading-relaxed">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
