"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Star } from "lucide-react";

// Validate either email or a 10-digit Indian phone number
const schema = z.object({
  contact: z.string().refine(
    (value) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const isPhone = /^[6-9]\d{9}$/.test(value);
      return isEmail || isPhone;
    },
    {
      message: "Please enter a valid Email Address or a 10-digit Indian Phone Number.",
    }
  ),
});

type FormData = z.infer<typeof schema>;

export default function CTASection() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedVal, setSubmittedVal] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    setSubmittedVal(data.contact);
    setSubmitted(true);
    reset();
  };

  return (
    <section className="relative py-24 bg-forest text-cream overflow-hidden">
      {/* Ghost text background */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none">
        <h2 className="font-display font-black text-[22vw] leading-none text-cream/[0.02] tracking-wider uppercase select-none">
          SATTU
        </h2>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gold bg-gold/10 px-5 py-2 rounded-full border border-gold/20 inline-block mb-6"
        >
          Special Launch Offer
        </motion.span>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-cream uppercase leading-tight">
          READY TO POWER <span className="text-gold">UP?</span>
        </h2>
        
        <p className="text-sm sm:text-base text-cream/80 max-w-xl mx-auto mt-6 leading-relaxed font-medium">
          Subscribe below to unlock an exclusive **20% discount** coupon on your first order. We will send the code directly to your email or WhatsApp!
        </p>

        {/* Stateful Form Container */}
        <div className="mt-10 max-w-md mx-auto relative min-h-[100px]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="cta-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col space-y-3"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-grow">
                    <Input
                      type="text"
                      placeholder="Enter Email or WhatsApp Number"
                      {...register("contact")}
                      className="bg-cream text-dark border-transparent rounded-xl px-5 py-3 h-12 w-full text-sm font-semibold focus-visible:ring-gold"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-saffron text-cream hover:bg-saffron/90 font-bold uppercase tracking-wider text-xs px-8 h-12 rounded-xl shrink-0 transition-colors shadow-lg"
                  >
                    Get 20% Off
                  </Button>
                </div>
                {errors.contact && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-red-300 font-bold text-left pl-2"
                  >
                    {errors.contact.message}
                  </motion.p>
                )}
              </motion.form>
            ) : (
              <motion.div
                key="success-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
              >
                <CheckCircle2 className="w-10 h-10 text-gold mx-auto mb-3 animate-bounce" />
                <h4 className="font-display text-2xl font-black uppercase text-cream tracking-wide">
                  COUPON SENT!
                </h4>
                <p className="text-xs sm:text-sm text-cream/90 mt-2 font-medium">
                  We've sent your 20% off code **SATTU20** to **{submittedVal}**. Enter it at checkout to claim your savings!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-gold underline font-bold mt-4 block mx-auto hover:text-gold/80"
                >
                  Enter another contact
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Animated badge marquee ticker */}
        <div className="mt-16 overflow-hidden relative w-full py-4 border-y border-white/10 select-none">
          <motion.div
            className="flex whitespace-nowrap gap-10"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 18,
            }}
          >
            {Array.from({ length: 4 }).map((_, outerIdx) => (
              <div key={outerIdx} className="flex space-x-10">
                <span className="flex items-center text-xs font-extrabold uppercase tracking-widest text-gold">
                  <Star className="w-3.5 h-3.5 fill-gold text-gold mr-2" />
                  100% Natural Chana
                </span>
                <span className="flex items-center text-xs font-extrabold uppercase tracking-widest text-gold">
                  <Star className="w-3.5 h-3.5 fill-gold text-gold mr-2" />
                  No Preservatives
                </span>
                <span className="flex items-center text-xs font-extrabold uppercase tracking-widest text-gold">
                  <Star className="w-3.5 h-3.5 fill-gold text-gold mr-2" />
                  Made In Bihar, India
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
