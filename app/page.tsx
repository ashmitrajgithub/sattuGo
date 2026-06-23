"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeTicker from "@/components/MarqueeTicker";
import WhySattu from "@/components/WhySattu";
import ProductsSection from "@/components/ProductsSection";
import HowItWorks from "@/components/HowItWorks";
import NutritionComparison from "@/components/NutritionComparison";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero Landing Block with WebGL 3D Canvas backdrop */}
        <HeroSection />

        {/* 2. Infinite Marquee banner */}
        <MarqueeTicker />

        {/* 3. Why Choose Sattu benefit grid */}
        <WhySattu />

        {/* 4. Products Showcase Cards teaser */}
        <ProductsSection />

        {/* 5. How It Works Timeline Connectors */}
        <HowItWorks />

        {/* 6. Nutrient comparison metrics */}
        <NutritionComparison />

        {/* 7. Hinglish testimonials reviews */}
        <Testimonials />

        {/* 8. Subscription validated form */}
        <CTASection />
      </main>

      {/* Footer Branding Links */}
      <Footer />
    </>
  );
}
