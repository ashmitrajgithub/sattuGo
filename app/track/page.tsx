"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/lib/AppContext";
import { Search, Compass, Truck, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STAGES = ["Placed", "Packed", "Dispatched", "Out for Delivery", "Delivered"];

export default function TrackPage() {
  const { orders, trackingOrderId, setTrackingOrderId } = useApp();
  const [searchId, setSearchId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (trackingOrderId) {
      setSearchId(trackingOrderId);
    }
  }, [trackingOrderId]);

  // Find order
  const activeOrder = orders.find(
    (o) => o.id.trim().toUpperCase() === searchId.trim().toUpperCase()
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId) {
      setErrorMsg("Please enter a tracking ID.");
      return;
    }

    const found = orders.some(
      (o) => o.id.trim().toUpperCase() === searchId.trim().toUpperCase()
    );

    if (found) {
      setTrackingOrderId(searchId.trim().toUpperCase());
      setErrorMsg("");
    } else {
      setErrorMsg("Order not found. Try searching SG-8392");
    }
  };

  const currentStageIndex = activeOrder ? STAGES.indexOf(activeOrder.status) : -1;

  return (
    <>
      <Navbar />
      <div className="bg-cream min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Compass className="w-12 h-12 text-saffron mx-auto mb-4 animate-spin-slow" />
            <h1 className="font-display text-4xl sm:text-6xl font-black text-dark uppercase tracking-tight">
              SHIPMENT <span className="text-saffron">TRACKER</span>
            </h1>
            <p className="text-xs sm:text-sm text-dark/70 font-semibold mt-2">
              Enter your tracking code below to follow your order routing status in real-time.
            </p>
          </div>

          {/* Search box */}
          <div className="bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
            <form onSubmit={handleSearchSubmit} className="space-y-3">
              <label className="text-xs font-bold uppercase text-dark/60 pl-1">Enter Order Code</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Search className="w-5 h-5 absolute left-4 top-3.5 text-dark/40" />
                  <input
                    type="text"
                    placeholder="e.g. SG-8392"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    className="bg-cream/40 border border-border/50 rounded-xl pl-11 pr-4 py-3 h-12 w-full text-sm font-semibold text-dark placeholder-dark/40 uppercase focus:ring-1 focus:ring-saffron focus:outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-saffron text-cream font-bold uppercase tracking-wider text-xs px-8 h-12 rounded-xl transition-colors shadow-md cursor-pointer"
                >
                  Track Order
                </Button>
              </div>
              {errorMsg && <p className="text-xs text-red-500 font-bold pl-1">{errorMsg}</p>}
            </form>
          </div>

          {/* Tracking Result Details */}
          <AnimatePresence mode="wait">
            {activeOrder ? (
              <motion.div
                key="tracking-data"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Timeline display Card */}
                <div className="bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm">
                  <div className="flex justify-between items-center pb-4 border-b border-border/20 mb-8">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-dark/40">Status Summary</span>
                      <h3 className="font-display text-2xl font-black text-saffron uppercase mt-0.5">
                        {activeOrder.status}
                      </h3>
                    </div>
                    <Clock className="w-8 h-8 text-saffron" />
                  </div>

                  {/* Horizontal / Vertical Timeline */}
                  <div className="relative pl-6 sm:pl-0 sm:flex sm:justify-between items-start space-y-8 sm:space-y-0 py-4">
                    {/* Horizontal Connector Line (desktop) */}
                    <div className="absolute left-[30px] right-[30px] top-[19px] h-1 bg-border/60 z-0 hidden sm:block">
                      <div
                        className="h-full bg-saffron transition-all duration-500"
                        style={{
                          width: `${(currentStageIndex / (STAGES.length - 1)) * 100}%`,
                        }}
                      />
                    </div>

                    {/* Vertical Connector Line (mobile) */}
                    <div className="absolute left-[13px] top-[24px] bottom-[24px] w-1 bg-border/60 z-0 block sm:hidden">
                      <div
                        className="w-full bg-saffron transition-all duration-500"
                        style={{
                          height: `${(currentStageIndex / (STAGES.length - 1)) * 100}%`,
                        }}
                      />
                    </div>

                    {STAGES.map((stage, idx) => {
                      const isCompleted = idx <= currentStageIndex;
                      const isCurrent = idx === currentStageIndex;

                      return (
                        <div key={stage} className="flex sm:flex-col items-start sm:items-center relative z-10 sm:w-1/5 text-center">
                          {/* Circle dot node */}
                          <div
                            className={`w-7 h-7 rounded-full border-2 bg-white flex items-center justify-center transition-colors duration-300 shrink-0 ${
                              isCompleted
                                ? "border-saffron bg-saffron text-cream"
                                : "border-border/60 text-dark/20"
                            }`}
                          >
                            {isCompleted && <CheckCircle2 className="w-4.5 h-4.5 fill-white text-saffron" />}
                          </div>

                          {/* Stage name */}
                          <h5
                            className={`ml-4 sm:ml-0 sm:mt-3 text-xs font-bold uppercase tracking-wider ${
                              isCurrent
                                ? "text-saffron font-black scale-105 duration-200"
                                : isCompleted
                                ? "text-dark"
                                : "text-dark/40"
                            }`}
                          >
                            {stage}
                          </h5>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Address Summary */}
                  <div className="bg-white border border-border/30 rounded-3xl p-6 shadow-sm space-y-4">
                    <h4 className="font-display text-lg font-black text-dark uppercase tracking-wide pb-2 border-b border-border/20">
                      Shipping Details
                    </h4>
                    <div className="text-xs space-y-2.5 font-semibold text-dark/70">
                      <div className="flex justify-between">
                        <span className="text-dark/40">Recipient:</span>
                        <span>{activeOrder.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dark/40">Contact Mobile:</span>
                        <span>{activeOrder.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-dark/40">Payment Option:</span>
                        <span>{activeOrder.paymentMethod}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-dark/40 mb-1">Shipping Destination:</span>
                        <span className="text-dark bg-cream/40 p-3 rounded-xl border border-border/20 font-medium">
                          {activeOrder.address}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Items Invoice list */}
                  <div className="bg-white border border-border/30 rounded-3xl p-6 shadow-sm space-y-4">
                    <h4 className="font-display text-lg font-black text-dark uppercase tracking-wide pb-2 border-b border-border/20">
                      Receipt Summary
                    </h4>
                    <div className="space-y-3">
                      {activeOrder.items.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-xs sm:text-sm font-semibold">
                          <div className="flex items-center">
                            <span className="w-5 h-5 flex items-center justify-center bg-saffron/10 text-saffron rounded-md mr-3 text-[10px] font-bold">
                              {item.quantity}x
                            </span>
                            <span className="text-dark">{item.name}</span>
                          </div>
                          <span className="text-dark/60">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border/20 text-xs sm:text-sm font-bold text-dark space-y-1">
                      <div className="flex justify-between text-dark/60 font-semibold">
                        <span>Subtotal</span>
                        <span>₹{activeOrder.subtotal}</span>
                      </div>
                      {activeOrder.discount > 0 && (
                        <div className="flex justify-between text-forest font-semibold">
                          <span>Discount (Coupon)</span>
                          <span>-₹{activeOrder.discount.toFixed(0)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-base font-black text-dark pt-2">
                        <span>Total Invoice</span>
                        <span className="text-saffron">₹{activeOrder.total.toFixed(0)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-tracker"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-64 bg-white border border-border/30 rounded-3xl flex flex-col items-center justify-center text-center p-6 shadow-sm"
              >
                <Truck className="w-12 h-12 text-dark/20 animate-pulse mb-3" />
                <h3 className="font-display text-xl font-black uppercase text-dark/40">
                  Ready to Track
                </h3>
                <p className="text-xs text-dark/60 max-w-sm leading-relaxed font-semibold">
                  Type your order reference (such as the mock code **`SG-8392`**) in the input above to check packaging and shipping dispatch updates.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </>
  );
}
