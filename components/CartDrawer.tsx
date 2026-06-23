"use client";

import { useApp } from "@/lib/AppContext";
import { X, Plus, Minus, Trash2, ShoppingBag, Tag } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function CartDrawer() {
  const { cart, updateQuantity, removeFromCart, activePortal, setActivePortal } = useApp();
  const router = useRouter();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  if (activePortal !== "cart") return null;

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // 20% discount if promoApplied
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

  const handleCheckoutTransition = () => {
    setActivePortal(null);
    router.push("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={() => setActivePortal(null)}
        className="absolute inset-0 bg-dark"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-screen max-w-md bg-cream border-l border-border/40 shadow-2xl flex flex-col justify-between"
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-border/40 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-saffron">
              <ShoppingBag className="w-6 h-6" />
              <h2 className="font-display text-2xl font-black uppercase text-dark">
                YOUR CART ({totalQuantity})
              </h2>
            </div>
            <button
              onClick={() => setActivePortal(null)}
              className="p-2 text-dark/70 hover:text-saffron hover:bg-muted rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Drawer Body - Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="w-16 h-16 text-dark/20 animate-pulse" />
                <h3 className="font-display text-2xl font-black uppercase text-dark/50">
                  Cart is Empty
                </h3>
                <p className="text-sm text-dark/60 max-w-xs font-semibold">
                  Add some refreshing ready-to-drink Sattu protein bottles to get started!
                </p>
                <Button
                  onClick={() => {
                    setActivePortal(null);
                    const target = document.querySelector("#products");
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-saffron text-cream font-bold uppercase tracking-wider py-2 px-6 rounded-full"
                >
                  Shop Now
                </Button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center bg-white border border-border/30 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative"
                >
                  {/* Item Image */}
                  <div className="relative w-16 h-16 bg-cream rounded-xl shrink-0 flex items-center justify-center p-2">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Item Info */}
                  <div className="ml-4 flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-display text-lg font-black text-dark uppercase tracking-wide">
                          {item.name}
                        </h4>
                        <span className="text-[10px] uppercase font-bold text-dark/50 tracking-wider">
                          {item.flavor}
                        </span>
                      </div>
                      <span className="font-display text-lg font-black text-dark">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-lg bg-cream">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-dark/60 hover:text-saffron"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-dark">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-dark/60 hover:text-saffron"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-dark/40 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer - Calculations & Coupon */}
          {cart.length > 0 && (
            <div className="p-6 bg-white border-t border-border/40 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
              {/* Promo Code Input */}
              <div className="mb-4">
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 absolute left-3 top-3.5 text-dark/40" />
                    <input
                      type="text"
                      placeholder="Coupon (SATTU20)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      disabled={promoApplied}
                      className="bg-cream border border-border/50 rounded-xl pl-9 pr-4 py-2.5 h-11 w-full text-xs font-semibold text-dark placeholder-dark/40 uppercase disabled:opacity-60"
                    />
                  </div>
                  <Button
                    onClick={applyPromo}
                    disabled={promoApplied || !promoCode}
                    className="bg-forest text-cream font-bold uppercase tracking-wider text-[10px] px-4 h-11 rounded-xl"
                  >
                    Apply
                  </Button>
                </div>
                {promoApplied && (
                  <p className="text-[10px] text-forest font-bold mt-1.5 pl-1">
                    Promo code SATTU20 successfully applied! (20% off)
                  </p>
                )}
                {promoError && (
                  <p className="text-[10px] text-red-500 font-bold mt-1.5 pl-1">
                    {promoError}
                  </p>
                )}
              </div>

              {/* Pricing breakdown */}
              <div className="space-y-2.5 pb-6 border-b border-border/40 text-xs sm:text-sm font-semibold">
                <div className="flex justify-between text-dark/70">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-forest">
                    <span>Discount (20%)</span>
                    <span>-₹{discount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between text-dark/70">
                  <span>Shipping</span>
                  <span className="text-forest uppercase font-bold">Free</span>
                </div>
                <div className="flex justify-between text-base sm:text-lg font-black text-dark pt-2.5 border-t border-border/20">
                  <span>Total</span>
                  <span>₹{total.toFixed(0)}</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <div className="pt-6">
                <Button
                  onClick={handleCheckoutTransition}
                  className="w-full bg-saffron text-cream font-bold uppercase tracking-wider py-4 rounded-xl glow-saffron-hover text-xs"
                >
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
