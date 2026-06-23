"use client";

import { useApp } from "@/lib/AppContext";
import { useRouter, usePathname } from "next/navigation";

export default function Footer() {
  const { setActivePortal } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();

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
    <footer className="bg-dark text-cream border-t border-cream/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-cream/10">
          {/* Brand Info */}
          <div className="flex flex-col space-y-4">
            <span className="font-display text-3xl font-black tracking-tight text-saffron">
              SATTU<span className="text-forest">GO</span>
            </span>
            <p className="text-cream/70 text-sm max-w-xs">
              Bringing Bihar's ancient superfood to your modern life. Bold, clean, plant protein drink for healthy fuel without the crash.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-cream/5 hover:bg-saffron hover:text-cream text-cream/80 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-cream/5 hover:bg-saffron hover:text-cream text-cream/80 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-cream/5 hover:bg-forest hover:text-cream text-cream/80 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Products */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-saffron mb-4">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li>
                <button
                  onClick={(e) => handleNavClick(e, "/products")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Mango Twist Sattu
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNavClick(e, "/products")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Classic Roasted Chana
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNavClick(e, "/products")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Kesar Badam Sattu
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNavClick(e, "/products")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Value Bundles
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-saffron mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li>
                <button
                  onClick={(e) => handleNavClick(e, "/story")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNavClick(e, "#why-sattu")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Sattu Science
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-cream transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cream transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-saffron mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li>
                <button
                  onClick={() => router.push("/track")}
                  className="hover:text-cream transition-colors text-left"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => router.push("/profile")}
                  className="hover:text-cream transition-colors text-left"
                >
                  My Account
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-cream transition-colors">
                  FAQs & Help
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cream transition-colors">
                  Return Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-cream/40">
          <p>&copy; {new Date().getFullYear()} SattuGo Beverage Pvt. Ltd. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-cream transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cream transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cream transition-colors">
              FSSAI License
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
