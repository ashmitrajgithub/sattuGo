"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import Hero3DCanvas from "@/components/Hero3DCanvas";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function StatCounter({ value, suffix = "", text, label }: { value: number; suffix?: string; text?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: 2.2,
        ease: "easeOut",
        onUpdate(latest) {
          if (ref.current) {
            ref.current.textContent = text ? text : Math.round(latest).toString() + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, value, suffix, text]);

  return (
    <div ref={containerRef} className="flex flex-col items-center md:items-start text-center md:text-left">
      <span ref={ref} className="font-display text-4xl sm:text-5xl font-black text-saffron">
        0
      </span>
      <span className="text-[10px] sm:text-xs font-bold tracking-widest text-dark/50 uppercase mt-1">
        {label}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const router = useRouter();
  const heroRef = useRef(null);

  const headline = "DESI POWER. IN A BOTTLE.";
  const words = headline.split(" ");

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] sm:min-h-[calc(100vh-80px)] flex items-center justify-center bg-cream overflow-hidden py-16"
    >
      {/* 3D WebGL Swirling Particle Canvas */}
      <Hero3DCanvas />

      {/* Large watermark text */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none">
        <h1 className="font-display font-black text-[25vw] leading-none text-dark/[0.02] tracking-wider uppercase select-none">
          SATTU
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text content */}
        <div className="md:col-span-7 flex flex-col justify-center text-center md:text-left order-2 md:order-1">
          
          {/* Saffron Glowing Live Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center space-x-2 bg-saffron/10 border border-saffron/20 rounded-full px-4.5 py-1.5 self-center md:self-start w-fit mb-6 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-saffron"></span>
            </span>
            <span className="text-saffron text-[10px] font-black uppercase tracking-widest">
              India's 1st Ready-to-Drink Chana Protein
            </span>
          </motion.div>

          {/* Headline Word-by-word stagger */}
          <div className="flex flex-wrap justify-center md:justify-start">
            {words.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1 + 0.2,
                  ease: [0.2, 0.65, 0.3, 0.9],
                }}
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-dark mr-3 sm:mr-4 mb-2 lg:mb-3"
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* Subheading fade-in */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            className="text-sm sm:text-base lg:text-lg text-dark/70 font-semibold max-w-2xl mt-4 leading-relaxed"
          >
            Ditch the artificial powders. Fuel your modern performance with the ancient superfood of Bihar. Freshly dry-roasted chana, natural spices, and zero chemicals. 
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8"
          >
            <Button
              onClick={() => router.push("/products")}
              className="bg-saffron text-cream font-bold uppercase tracking-wider text-xs px-9 py-4 rounded-full hover:bg-saffron/90 glow-saffron-hover transition-all h-auto cursor-pointer shadow-lg"
            >
              Shop Now
            </Button>
            <Button
              onClick={() => router.push("/story")}
              variant="outline"
              className="border-2 border-forest text-forest bg-transparent font-bold uppercase tracking-wider text-xs px-9 py-4 rounded-full hover:bg-forest hover:text-cream transition-all h-auto cursor-pointer shadow-sm"
            >
              Our Story
            </Button>
          </motion.div>

          {/* Stats counters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-dark/10 pt-8 mt-12 w-full max-w-lg"
          >
            <StatCounter value={25} suffix="g" label="Pure Protein" />
            <StatCounter value={100} text="100%" label="All Natural" />
            <StatCounter value={3} label="Super Flavors" />
          </motion.div>
        </div>

        {/* Right Column: Bottle mockup with CSS float animation & SVG circle text */}
        <div className="md:col-span-5 flex justify-center items-center order-1 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[420px] md:y-[420px] flex items-center justify-center"
          >
            {/* Background saffron colored circle element */}
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-saffron/20 to-gold/20 opacity-40 blur-2xl"></div>

            {/* Rotating SVG circular text path */}
            <div className="absolute inset-0 w-full h-full animate-spin-slow select-none pointer-events-none">
              <svg className="w-full h-full text-saffron/15 font-bold" viewBox="0 0 100 100">
                <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                <text className="text-[5px] uppercase font-black tracking-[3px] fill-current">
                  <textPath href="#circlePath">
                    India's First Ready To Drink Sattu • Pure Chana Protein •
                  </textPath>
                </text>
              </svg>
            </div>
            
            {/* Mockup image */}
            <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 relative animate-float z-10">
              <Image
                src="/images/sattugo_hero_bottle.png"
                alt="SattuGo Hero Bottle Mockup"
                fill
                priority
                className="object-contain drop-shadow-[0_25px_35px_rgba(232,98,26,0.35)]"
                sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, 320px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
