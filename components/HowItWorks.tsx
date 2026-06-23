"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassWater, CreditCard, Truck, Flame } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopLineRef = useRef<SVGPathElement>(null);
  const mobileLineRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    // Desktop animation
    if (desktopLineRef.current) {
      const length = desktopLineRef.current.getTotalLength();
      gsap.set(desktopLineRef.current, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(desktopLineRef.current, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.8,
        },
      });
    }

    // Mobile animation
    if (mobileLineRef.current) {
      const length = mobileLineRef.current.getTotalLength();
      gsap.set(mobileLineRef.current, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(mobileLineRef.current, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 80%",
          scrub: 0.8,
        },
      });
    }
  }, { scope: containerRef });

  const steps = [
    {
      step: "01",
      title: "Choose Flavor",
      description: "Pick from Mango Twist, Classic Sattu, or royal Kesar Badam.",
      icon: <GlassWater className="w-8 h-8 text-cream" />,
    },
    {
      step: "02",
      title: "Place Order",
      description: "Fast checkout using simulated secure cards or UPI payment methods.",
      icon: <CreditCard className="w-8 h-8 text-cream" />,
    },
    {
      step: "03",
      title: "We Ship Fast",
      description: "Dispatched from Patna within 12 hours. Express delivery across India.",
      icon: <Truck className="w-8 h-8 text-cream" />,
    },
    {
      step: "04",
      title: "Fuel Up",
      description: "Shake, open, drink, and unleash the raw desi protein energy.",
      icon: <Flame className="w-8 h-8 text-cream" />,
    },
  ];

  return (
    <section
      ref={containerRef}
      id="our-story"
      className="py-24 bg-cream relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-forest bg-forest/10 px-4 py-1.5 rounded-full"
          >
            How SattuGo Works
          </motion.span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-dark mt-4 uppercase leading-tight">
            FROM FARM TO <span className="text-saffron">BOTTLE</span>
          </h2>
          <p className="text-sm sm:text-base text-dark/70 font-medium mt-6">
            Our process is simple, clean, and fast. Freshly roasted in Bihar, delivered directly to your doorstep.
          </p>
        </div>

        {/* Process Map */}
        <div className="relative mt-16 md:mt-24">
          {/* Desktop SVG Connector Line */}
          <div className="absolute top-[35px] left-[12%] right-[12%] h-[4px] z-0 hidden md:block">
            <svg className="w-full h-full" viewBox="0 0 1000 4" fill="none" preserveAspectRatio="none">
              <path
                ref={desktopLineRef}
                d="M0 2 H1000"
                stroke="#E8621A"
                strokeWidth="4"
                strokeDasharray="8, 8"
              />
            </svg>
          </div>

          {/* Mobile SVG Connector Line */}
          <div className="absolute left-[39px] top-[40px] bottom-[40px] w-[4px] z-0 block md:hidden">
            <svg className="w-full h-full" fill="none" preserveAspectRatio="none">
              <path
                ref={mobileLineRef}
                d="M 2 0 L 2 1000"
                stroke="#E8621A"
                strokeWidth="4"
                strokeDasharray="8, 8"
              />
            </svg>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
            {steps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="flex md:flex-col items-start md:items-center text-left md:text-center group"
              >
                {/* Icon Circle */}
                <div className="relative flex-shrink-0 w-20 h-20 bg-forest rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 z-10">
                  {item.icon}
                  {/* Pulse Ring */}
                  <span className="absolute inset-0 rounded-full border-2 border-forest/30 scale-100 animate-ping group-hover:animate-none"></span>
                  {/* Step Badge */}
                  <span className="absolute -top-1 -right-1 bg-saffron text-cream text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {item.step}
                  </span>
                </div>

                {/* Text Content */}
                <div className="ml-6 md:ml-0 md:mt-6">
                  <h3 className="font-display text-xl sm:text-2xl font-black text-dark uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-dark/60 font-medium leading-relaxed mt-2 max-w-[240px]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
