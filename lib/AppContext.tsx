"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  flavor: string;
  color: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  date: string;
  status: "Placed" | "Packed" | "Dispatched" | "Out for Delivery" | "Delivered";
  name: string;
  phone: string;
  address: string;
  paymentMethod: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  orders: Order[];
  placeOrder: (details: { name: string; phone: string; address: string; paymentMethod: string }) => Order;
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  activePortal: "cart" | "checkout" | "track" | "profile" | null;
  setActivePortal: (portal: "cart" | "checkout" | "track" | "profile" | null) => void;
  trackingOrderId: string;
  setTrackingOrderId: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultProfile: UserProfile = {
  name: "Ashmit Raj",
  email: "ashmit.raj@example.com",
  phone: "+91 9876543210",
  address: "12, Boring Road, Patna, Bihar - 800001",
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [activePortal, setActivePortal] = useState<"cart" | "checkout" | "track" | "profile" | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string>("");

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCart = localStorage.getItem("sattugo_cart");
      const storedOrders = localStorage.getItem("sattugo_orders");
      const storedProfile = localStorage.getItem("sattugo_profile");

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        // Create initial mock order for tracking demonstration
        const mockOrder: Order = {
          id: "SG-8392",
          items: [
            {
              id: "classic-sattu",
              name: "Classic Sattu",
              price: 99,
              quantity: 6,
              image: "/images/classic_sattu_bottle.png",
              flavor: "OG Classic",
              color: "from-amber-800 to-amber-950",
            },
          ],
          subtotal: 594,
          discount: 118.8,
          total: 475.2,
          date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          status: "Dispatched",
          name: "Ashmit Raj",
          phone: "+91 9876543210",
          address: "12, Boring Road, Patna, Bihar - 800001",
          paymentMethod: "UPI (Paytm)",
        };
        setOrders([mockOrder]);
        localStorage.setItem("sattugo_orders", JSON.stringify([mockOrder]));
      }
      if (storedProfile) setProfile(JSON.parse(storedProfile));
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem("sattugo_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem("sattugo_orders", JSON.stringify(orders));
    }
  }, [orders]);

  const addToCart = (newItem: Omit<CartItem, "quantity">) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === newItem.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...newItem, quantity: 1 }];
    });
    // Open cart drawer when item is added
    setActivePortal("cart");
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (details: { name: string; phone: string; address: string; paymentMethod: string }) => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    // Apply 20% intro discount
    const discount = subtotal * 0.2;
    const total = subtotal - discount;

    const newOrder: Order = {
      id: `SG-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      subtotal,
      discount,
      total,
      date: new Date().toISOString(),
      status: "Placed",
      name: details.name,
      phone: details.phone,
      address: details.address,
      paymentMethod: details.paymentMethod,
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("sattugo_orders", JSON.stringify(updatedOrders));

    // Clear cart
    setCart([]);
    localStorage.setItem("sattugo_cart", JSON.stringify([]));

    // Automatically select order for tracking
    setTrackingOrderId(newOrder.id);
    return newOrder;
  };

  const updateProfile = (updatedDetails: Partial<UserProfile>) => {
    const newProfile = { ...profile, ...updatedDetails };
    setProfile(newProfile);
    localStorage.setItem("sattugo_profile", JSON.stringify(newProfile));
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        orders,
        placeOrder,
        profile,
        updateProfile,
        activePortal,
        setActivePortal,
        trackingOrderId,
        setTrackingOrderId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
