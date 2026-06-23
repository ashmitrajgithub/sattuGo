"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/lib/AppContext";
import { User, ShoppingBag, MapPin, Edit3, Compass, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { profile, orders, updateProfile, setTrackingOrderId } = useApp();
  const [activeTab, setActiveTab] = useState<"details" | "history" | "addresses">("details");
  const [editMode, setEditMode] = useState(false);
  const router = useRouter();

  // Form edit fields
  const [editName, setEditName] = useState(profile.name);
  const [editEmail, setEditEmail] = useState(profile.email);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editAddress, setEditAddress] = useState(profile.address);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      email: editEmail,
      phone: editPhone,
      address: editAddress,
    });
    setEditMode(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleShortcutTrack = (orderId: string) => {
    setTrackingOrderId(orderId);
    router.push("/track");
  };

  return (
    <>
      <Navbar />
      <div className="bg-cream min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Dashboard */}
          <div className="flex items-center space-x-5 mb-10 pb-6 border-b border-border/30">
            <div className="w-16 h-16 rounded-full bg-saffron text-cream flex items-center justify-center font-black text-xl shadow-md uppercase shrink-0">
              {profile.name.substring(0, 2)}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-dark/40 tracking-wider">Welcome back!</span>
              <h1 className="font-display text-3xl sm:text-4xl font-black text-dark uppercase mt-0.5">
                {profile.name}
              </h1>
            </div>
          </div>

          {/* Tab Menu Header */}
          <div className="bg-white border border-border/20 rounded-full flex p-1 mb-8 text-xs sm:text-sm font-bold uppercase select-none shadow-sm">
            <button
              onClick={() => setActiveTab("details")}
              className={`py-3 rounded-full flex-1 transition-all cursor-pointer ${
                activeTab === "details" ? "bg-dark text-cream font-black" : "text-dark/40 hover:text-dark"
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`py-3 rounded-full flex-1 transition-all cursor-pointer ${
                activeTab === "history" ? "bg-dark text-cream font-black" : "text-dark/40 hover:text-dark"
              }`}
            >
              Order History ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab("addresses")}
              className={`py-3 rounded-full flex-1 transition-all cursor-pointer ${
                activeTab === "addresses" ? "bg-dark text-cream font-black" : "text-dark/40 hover:text-dark"
              }`}
            >
              Saved Address
            </button>
          </div>

          {/* Success Dialog */}
          {saveSuccess && (
            <div className="flex items-center space-x-2.5 p-3 bg-forest/10 border border-forest/20 rounded-xl text-forest text-xs font-bold mb-6">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Profile details updated successfully!</span>
            </div>
          )}

          {/* Tab Layout Screens */}
          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              {/* TAB 1: Profile Details */}
              {activeTab === "details" && (
                <motion.div
                  key="details-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6"
                >
                  {!editMode ? (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center pb-2 border-b border-border/20">
                        <h3 className="font-display text-xl font-black text-dark uppercase tracking-wide">
                          Account Profile
                        </h3>
                        <button
                          onClick={() => {
                            setEditName(profile.name);
                            setEditEmail(profile.email);
                            setEditPhone(profile.phone);
                            setEditAddress(profile.address);
                            setEditMode(true);
                          }}
                          className="text-saffron hover:underline flex items-center text-xs font-bold uppercase cursor-pointer"
                        >
                          <Edit3 className="w-4.5 h-4.5 mr-1" /> Edit Profile
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-bold text-dark/70 uppercase">
                        <div>
                          <span className="text-dark/45 block">Full Name</span>
                          <span className="text-dark text-sm mt-1 block font-semibold">{profile.name}</span>
                        </div>
                        <div>
                          <span className="text-dark/45 block">Email Address</span>
                          <span className="text-dark text-sm mt-1 block font-semibold">{profile.email}</span>
                        </div>
                        <div>
                          <span className="text-dark/45 block">Phone Number</span>
                          <span className="text-dark text-sm mt-1 block font-semibold">{profile.phone}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleProfileSave} className="space-y-4">
                      <div className="pb-2 border-b border-border/20">
                        <h3 className="font-display text-xl font-black text-dark uppercase tracking-wide">
                          Edit Profile Details
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="flex flex-col space-y-1">
                          <label className="text-[10px] font-bold uppercase text-dark/40">Full Name</label>
                          <input
                            type="text"
                            required
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="bg-cream/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-semibold text-dark focus:ring-1 focus:ring-saffron focus:outline-none"
                          />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col space-y-1">
                          <label className="text-[10px] font-bold uppercase text-dark/40">Email</label>
                          <input
                            type="email"
                            required
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            className="bg-cream/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-semibold text-dark focus:ring-1 focus:ring-saffron focus:outline-none"
                          />
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col space-y-1 sm:col-span-2">
                          <label className="text-[10px] font-bold uppercase text-dark/40">Phone Number</label>
                          <input
                            type="text"
                            required
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="bg-cream/40 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-semibold text-dark focus:ring-1 focus:ring-saffron focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex space-x-3 pt-4">
                        <Button
                          type="submit"
                          className="bg-saffron text-cream font-bold uppercase tracking-wider text-xs px-6 py-3 rounded-xl flex-grow h-auto cursor-pointer"
                        >
                          Save Changes
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setEditMode(false)}
                          variant="outline"
                          className="border-border text-dark bg-transparent font-bold uppercase tracking-wider text-xs px-6 py-3 rounded-xl flex-grow h-auto cursor-pointer"
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}

              {/* TAB 2: Order History */}
              {activeTab === "history" && (
                <motion.div
                  key="history-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {orders.length === 0 ? (
                    <div className="bg-white border border-border/30 rounded-3xl p-8 text-center shadow-sm">
                      <ShoppingBag className="w-12 h-12 text-dark/25 mx-auto mb-3 animate-pulse" />
                      <h4 className="font-display text-xl font-black uppercase text-dark/45">No Orders Found</h4>
                      <p className="text-xs text-dark/60 max-w-xs mx-auto leading-relaxed mt-2 font-medium">
                        You have not placed any orders yet. Visit our shop catalog page and place your first checkout order!
                      </p>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-white border border-border/30 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-stretch justify-between"
                      >
                        {/* Order info */}
                        <div className="flex flex-col justify-between pr-4 mb-4 sm:mb-0 sm:border-r border-border/20 flex-grow">
                          <div>
                            <div className="flex items-center space-x-3">
                              <h5 className="font-display text-xl font-black text-dark uppercase">
                                {order.id}
                              </h5>
                              <span className="text-[9px] font-bold text-saffron bg-saffron/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                {order.status}
                              </span>
                            </div>
                            <span className="text-[10px] text-dark/50 font-bold uppercase tracking-wider block mt-1">
                              Ordered on {new Date(order.date).toLocaleDateString("en-IN", { dateStyle: "long" })}
                            </span>
                          </div>

                          <div className="text-xs font-semibold text-dark/60 space-y-1 mt-4">
                            {order.items.map((item) => (
                              <div key={item.id}>
                                {item.quantity}x {item.name} ({item.flavor})
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Invoice & tracker trigger */}
                        <div className="flex flex-col justify-between sm:pl-6 text-left sm:text-right shrink-0">
                          <div>
                            <span className="text-[10px] text-dark/40 uppercase font-bold tracking-wider block">Total Paid</span>
                            <span className="font-display text-2xl font-black text-dark block mt-0.5">₹{order.total.toFixed(0)}</span>
                          </div>

                          <button
                            onClick={() => handleShortcutTrack(order.id)}
                            className="flex items-center sm:justify-end text-xs font-black uppercase text-forest hover:text-saffron transition-colors mt-4 sm:mt-0 cursor-pointer"
                          >
                            <Compass className="w-4 h-4 mr-1.5" /> Track Package
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}

              {/* TAB 3: Saved Addresses */}
              {activeTab === "addresses" && (
                <motion.div
                  key="addresses-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white border border-border/30 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-border/20">
                    <div className="flex items-center space-x-2 text-dark">
                      <MapPin className="w-5 h-5 text-saffron shrink-0" />
                      <h3 className="font-display text-xl font-black uppercase">Shipping Addresses</h3>
                    </div>
                    <button
                      onClick={() => {
                        setEditAddress(profile.address);
                        setEditMode(true);
                        setActiveTab("details");
                      }}
                      className="text-saffron hover:underline text-xs font-bold uppercase cursor-pointer"
                    >
                      Change Address
                    </button>
                  </div>

                  <div className="bg-cream/40 p-5 border border-border/20 rounded-2xl">
                    <h5 className="text-[10px] font-bold uppercase text-dark/40 mb-1">{profile.name}</h5>
                    <p className="text-sm font-semibold text-dark leading-relaxed max-w-md">{profile.address}</p>
                    <p className="text-xs font-bold text-dark/65 mt-3">Contact Mobile: {profile.phone}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
