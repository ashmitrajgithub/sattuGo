"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/lib/AppContext";
import { CreditCard, CheckCircle2, ShieldCheck, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const checkoutSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters." }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: "Please enter a valid 10-digit mobile number." }),
  address: z.string().min(10, { message: "Please enter a detailed shipping address (min 10 chars)." }),
  paymentMethod: z.enum(["UPI", "Card", "COD"]),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cart, profile, placeOrder } = useApp();
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState("");
  const router = useRouter();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: profile.name,
      phone: profile.phone.replace("+91 ", ""),
      address: profile.address,
      paymentMethod: "UPI",
    },
  });

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  const discount = promoApplied ? subtotal * 0.2 : 0;
  const total = subtotal - discount;

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "SATTU20") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try SATTU20");
      setPromoApplied(false);
    }
  };

  const onSubmit = (data: CheckoutFormData) => {
    const formattedPhone = `+91 ${data.phone}`;
    const order = placeOrder({
      name: data.name,
      phone: formattedPhone,
      address: data.address,
      paymentMethod: data.paymentMethod === "UPI" ? "UPI (Paytm)" : data.paymentMethod === "Card" ? "Credit Card" : "Cash on Delivery",
    });
    setCreatedOrderId(order.id);
    setOrderSuccess(true);
    reset();
  };

  const handleTrackTransition = () => {
    setOrderSuccess(false);
    router.push("/track");
  };

  return (
    <>
      <Navbar />
      <div className="bg-cream min-h-screen py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {!orderSuccess ? (
              <motion.div
                key="checkout-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Form Details Column */}
                <div className="lg:col-span-7 bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="flex items-center space-x-2.5 text-saffron pb-3 border-b border-border/20">
                    <CreditCard className="w-6 h-6" />
                    <h2 className="font-display text-2xl font-black uppercase text-dark">
                      Shipping & Payment Info
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Security message */}
                    <div className="flex items-center space-x-3 p-3.5 bg-forest/10 border border-forest/20 rounded-2xl text-forest text-xs font-semibold">
                      <ShieldCheck className="w-5 h-5 shrink-0" />
                      <span>End-to-end sandbox simulated encryption active.</span>
                    </div>

                    {/* Name */}
                    <div className="flex flex-col space-y-1">
                      <label className="text-xs font-bold uppercase text-dark/50">Full Name</label>
                      <input
                        type="text"
                        {...register("name")}
                        className="bg-cream/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-semibold text-dark focus:ring-1 focus:ring-saffron focus:outline-none"
                      />
                      {errors.name && <p className="text-[10px] text-red-500 font-bold">{errors.name.message}</p>}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col space-y-1">
                      <label className="text-xs font-bold uppercase text-dark/50">Phone Number</label>
                      <div className="relative">
                        <span className="absolute left-4 top-[10.5px] text-sm font-semibold text-dark/50">+91</span>
                        <input
                          type="text"
                          {...register("phone")}
                          className="bg-cream/40 border border-border/50 rounded-xl pl-12 pr-4 py-2.5 text-sm font-semibold text-dark w-full focus:ring-1 focus:ring-saffron focus:outline-none"
                        />
                      </div>
                      {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone.message}</p>}
                    </div>

                    {/* Address */}
                    <div className="flex flex-col space-y-1">
                      <label className="text-xs font-bold uppercase text-dark/50">Shipping Address</label>
                      <textarea
                        rows={3}
                        {...register("address")}
                        className="bg-cream/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-semibold text-dark focus:ring-1 focus:ring-saffron focus:outline-none resize-none"
                      />
                      {errors.address && <p className="text-[10px] text-red-500 font-bold">{errors.address.message}</p>}
                    </div>

                    {/* Payment */}
                    <div className="flex flex-col space-y-1">
                      <label className="text-xs font-bold uppercase text-dark/50">Payment Method</label>
                      <div className="grid grid-cols-3 gap-3">
                        {["UPI", "Card", "COD"].map((method) => (
                          <label
                            key={method}
                            className="flex flex-col items-center justify-center p-3.5 bg-cream/20 border border-border/50 rounded-2xl cursor-pointer hover:border-saffron/40 transition-colors"
                          >
                            <input
                              type="radio"
                              value={method}
                              {...register("paymentMethod")}
                              className="accent-saffron h-4 w-4"
                            />
                            <span className="text-xs font-bold uppercase mt-1 text-dark/70">{method}</span>
                          </label>
                        ))}
                      </div>
                      {errors.paymentMethod && <p className="text-[10px] text-red-500 font-bold">{errors.paymentMethod.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      disabled={cart.length === 0}
                      className="w-full bg-saffron text-cream font-bold uppercase tracking-wider py-4 rounded-xl glow-saffron-hover text-xs h-auto mt-6 cursor-pointer"
                    >
                      Place Order (₹{total.toFixed(0)})
                    </Button>
                  </form>
                </div>

                {/* Summary details column */}
                <div className="lg:col-span-5 bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="flex items-center space-x-2 pb-3 border-b border-border/20 text-dark">
                    <ShoppingBag className="w-5 h-5" />
                    <h3 className="font-display text-xl font-black uppercase">
                      Order Summary
                    </h3>
                  </div>

                  {/* Cart Items list */}
                  <div className="space-y-4 overflow-y-auto max-h-56 pr-2">
                    {cart.length === 0 ? (
                      <p className="text-xs text-dark/55 font-semibold text-center py-4">No items in your cart.</p>
                    ) : (
                      cart.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                          <div className="flex items-center">
                            <span className="w-5 h-5 flex items-center justify-center bg-saffron/10 text-saffron rounded-md mr-2.5 text-[10px] font-bold shrink-0">
                              {item.quantity}x
                            </span>
                            <span className="text-dark truncate max-w-[120px]">{item.name}</span>
                          </div>
                          <span className="text-dark/70 shrink-0">₹{item.price * item.quantity}</span>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Promo box */}
                  {cart.length > 0 && (
                    <div className="pt-4 border-t border-border/20">
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder="Coupon Code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          disabled={promoApplied}
                          className="bg-cream/40 border border-border/50 rounded-xl px-3 py-2 text-xs font-semibold text-dark placeholder-dark/40 uppercase disabled:opacity-60 flex-1 focus:ring-1 focus:ring-saffron focus:outline-none"
                        />
                        <Button
                          onClick={applyPromo}
                          disabled={promoApplied || !promoCode}
                          className="bg-forest text-cream font-bold uppercase tracking-wider text-[10px] px-4 h-9 rounded-xl cursor-pointer"
                        >
                          Apply
                        </Button>
                      </div>
                      {promoApplied && (
                        <p className="text-[9px] text-forest font-bold mt-1.5 pl-1">
                          Coupon SATTU20 applied (20% off)
                        </p>
                      )}
                      {promoError && (
                        <p className="text-[9px] text-red-500 font-bold mt-1.5 pl-1">
                          {promoError}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Pricing details */}
                  <div className="pt-4 border-t border-border/20 text-xs sm:text-sm font-semibold text-dark/70 space-y-2.5">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-forest">
                        <span>Promo Code Discount</span>
                        <span>-₹{discount.toFixed(0)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping Fee</span>
                      <span className="text-forest uppercase font-bold">Free</span>
                    </div>
                    <div className="flex justify-between text-base font-black text-dark pt-3 border-t border-border/10">
                      <span>Total Invoice</span>
                      <span className="text-saffron">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="checkout-complete"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-border/30 rounded-3xl p-8 sm:p-12 text-center max-w-lg mx-auto shadow-xl space-y-6"
              >
                <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest mx-auto animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-black text-dark uppercase tracking-wide">
                    ORDER CONFIRMED!
                  </h2>
                  <p className="text-xs sm:text-sm text-dark/65 font-semibold mt-1">
                    Your roasted chana Sattu drinks are scheduled to ship.
                  </p>
                </div>

                <div className="p-4 bg-cream/40 border border-border/20 rounded-2xl max-w-xs mx-auto">
                  <span className="text-[10px] uppercase font-bold text-dark/40 tracking-wider">Tracking Reference</span>
                  <h4 className="font-display text-2xl font-black text-saffron uppercase mt-1 tracking-wider">
                    {createdOrderId}
                  </h4>
                </div>

                <p className="text-xs text-dark/60 font-semibold max-w-sm mx-auto leading-relaxed">
                  We have successfully created your order profile. You can check package updates using this code on our tracker page.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
                  <Button
                    onClick={handleTrackTransition}
                    className="bg-saffron hover:bg-saffron/90 text-cream font-bold uppercase tracking-wider text-xs py-3 px-6 rounded-xl flex-1 cursor-pointer h-auto"
                  >
                    Track Shipment
                  </Button>
                  <Button
                    onClick={() => router.push("/products")}
                    variant="outline"
                    className="border-2 border-forest text-forest bg-transparent font-bold uppercase tracking-wider text-xs py-3 px-6 rounded-xl flex-1 cursor-pointer h-auto"
                  >
                    Keep Shopping
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </>
  );
}
