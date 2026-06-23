"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  location: string;
  initials: string;
  bgClass: string;
  rating: number;
  text: string;
}

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      name: "Rahul Sharma",
      location: "Patna / Delhi",
      initials: "RS",
      bgClass: "bg-saffron text-cream",
      rating: 5,
      text: "Gym ke baad whey protein peeta tha toh bloating hoti thi. My dad suggested Sattu. Bro, SattuGo's Mango Twist is next level! Bloating completely gayab, gym energy solid.",
    },
    {
      name: "Priya Verma",
      location: "Mumbai",
      initials: "PV",
      bgClass: "bg-forest text-cream",
      rating: 5,
      text: "Office commute mein pack karke le jaati hoon. Subah se dopahar tak hunger controls perfectly. Classic flavor salty and refreshing hai, sweet artificial energy drinks se 100 times better!",
    },
    {
      name: "Aman Gupta",
      location: "Bangalore",
      initials: "AG",
      bgClass: "bg-gold text-dark",
      rating: 5,
      text: "Clean plant protein dhoondh raha tha without chemical artificial sweeteners. SattuGo Kesar Badam hits different! Saffron and badam ka taste super premium hai. Desi Power wins!",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };


  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="testimonials" className="py-24 bg-[#FBF5E6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-forest bg-forest/10 px-4 py-1.5 rounded-full"
          >
            Customer Reviews
          </motion.span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-dark mt-4 uppercase leading-tight">
            WHAT THE HUSTLERS <span className="text-saffron">SAY</span>
          </h2>
          <p className="text-sm sm:text-base text-dark/70 font-medium mt-6">
            Real feedback from gym-goers, office workers, and health enthusiasts across India.
          </p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-white border border-border/30 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
            >
              {/* Star Rating & Quote Text */}
              <div>
                <div className="flex space-x-1 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-dark/80 italic font-medium leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              {/* User Avatar & Name */}
              <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-border/30">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${review.bgClass}`}>
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-display text-lg font-black text-dark uppercase tracking-wide">
                    {review.name}
                  </h4>
                  <span className="text-xs text-dark/50 font-bold uppercase tracking-wider">
                    {review.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
