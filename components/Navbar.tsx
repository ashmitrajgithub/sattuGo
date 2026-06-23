"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/lib/AppContext";
import { ShoppingBag, User, Menu, X, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const { cart, setActivePortal } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: "Why Sattu", href: "#why-sattu" },
    { name: "Products", href: "/products" },
    { name: "Our Story", href: "/story" },
    { name: "Reviews", href: "#testimonials" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href.startsWith("#")) {
      if (pathname === "/") {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push("/" + href);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/80 backdrop-blur-md border-b border-border/40 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={(e) => handleNavClick(e, "#")}
                className="group flex flex-col text-left focus:outline-none"
              >
                <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-saffron">
                  SATTU<span className="text-forest">GO</span>
                </span>
                <span className="h-[2px] bg-saffron w-0 group-hover:w-full transition-all duration-300"></span>
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative group text-sm font-semibold tracking-wide uppercase text-dark/80 hover:text-saffron transition-colors"
                >
                  {link.name}
                  <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Search Order / Track Link */}
              <button
                onClick={() => router.push("/track")}
                aria-label="Track Order"
                className="p-2 text-dark/80 hover:text-saffron hover:bg-muted rounded-full transition-all duration-200"
              >
                <Compass className="w-5 h-5" />
              </button>

              {/* Profile Icon */}
              <button
                onClick={() => router.push("/profile")}
                aria-label="User Profile"
                className="p-2 text-dark/80 hover:text-saffron hover:bg-muted rounded-full transition-all duration-200"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setActivePortal("cart")}
                aria-label="Open Cart"
                className="relative p-2 text-dark/80 hover:text-saffron hover:bg-muted rounded-full transition-all duration-200"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalCartItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-cream bg-saffron rounded-full animate-bounce">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {/* Order Now CTA */}
              <Button
                onClick={() => router.push("/products")}
                className="hidden sm:inline-flex bg-saffron text-cream font-bold uppercase tracking-wider text-xs px-6 py-2 rounded-full hover:bg-saffron/90 glow-saffron-hover transition-all"
              >
                Order Now
              </Button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Mobile Menu"
                className="md:hidden p-2 text-dark/80 hover:text-saffron hover:bg-muted rounded-full transition-all duration-200"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-in Drawer */}
        <div
          className={`fixed inset-y-0 right-0 z-40 w-full max-w-sm bg-cream border-l border-border/50 shadow-2xl p-6 transition-transform duration-300 md:hidden flex flex-col justify-between ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-border/40">
              <span className="font-display text-2xl font-black tracking-tight text-saffron">
                SATTU<span className="text-forest">GO</span>
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-dark hover:bg-muted rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xl font-bold uppercase tracking-wide text-dark hover:text-saffron transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/track");
                }}
                className="text-left text-xl font-bold uppercase tracking-wide text-dark hover:text-saffron transition-colors"
              >
                Track Order
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/profile");
                }}
                className="text-left text-xl font-bold uppercase tracking-wide text-dark hover:text-saffron transition-colors"
              >
                My Account
              </button>
            </div>
          </div>

          <div className="pb-8">
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                router.push("/products");
              }}
              className="w-full bg-saffron text-cream font-bold uppercase tracking-wider py-4 rounded-xl glow-saffron-hover"
            >
              Order Now
            </Button>
          </div>
        </div>
      </nav>
      {/* Spacer to prevent layout shifts */}
      <div className="h-16 md:h-20 bg-transparent"></div>
    </>
  );
}
