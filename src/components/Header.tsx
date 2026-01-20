"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="text-white hover:opacity-80 transition-opacity"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo - Eager loading for instant display */}
        <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
          <img
            src="/images/logo.png"
            alt="168 Rentals"
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="h-44 md:h-64 w-auto"
          />
        </Link>

        {/* Book Now Button */}
        <Link
          href="/contact"
          className="bg-white/10 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-colors border border-white/20"
        >
          Book Now
        </Link>
      </div>

      {/* Full Screen Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
          <div className="px-6 py-4 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="text-white hover:opacity-80 transition-opacity"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src="/images/logo.png"
              alt="168 Rentals"
              className="h-44 md:h-64 w-auto"
            />
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-colors border border-white/20"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Now
            </Link>
          </div>

          <nav className="flex-1 flex flex-col justify-center items-start px-12 md:px-24">
            <ul className="space-y-6">
              {[
                { name: "Home", href: "/" },
                { name: "Our Services", href: "/services" },
                { name: "Our Fleet", href: "/our-fleet" },
                { name: "About us", href: "/#about" },
                { name: "Contact", href: "/contact" },
                { name: "Terms & Conditions", href: "/terms-conditions" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-3xl md:text-5xl font-gloock text-white hover:text-white/70 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <Link
                href="https://www.instagram.com/168rentals/"
                target="_blank"
                className="text-white/60 hover:text-white transition-colors text-sm underline"
              >
                instagram
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
