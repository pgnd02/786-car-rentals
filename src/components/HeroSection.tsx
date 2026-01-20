"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

const HERO_BACKGROUND_IMAGE = "/images/bmw-black-hero-hd.jpg";

export default function HeroSection() {
  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      style={{
        backgroundImage: `url('${HERO_BACKGROUND_IMAGE}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="font-gloock text-4xl md:text-6xl lg:text-7xl text-white max-w-4xl leading-tight">
          Melbourne Based Luxury And Daily Rentals
        </h1>

        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 text-white/90 text-sm font-medium hover:text-white transition-colors group"
        >
          Contact us
          <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      {/* Scroll Indicator - Animated */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10">
        <div className="relative w-24 h-24">
          {/* Rotating text */}
          <svg
            className="rotating-text w-full h-full"
            viewBox="0 0 100 100"
          >
            <defs>
              <path
                id="circlePath"
                d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
              />
            </defs>
            <text fill="white" fontSize="10" fontFamily="DM Sans">
              <textPath href="#circlePath" startOffset="0%">
                SCROLL DOWN - SCROLL DOWN -
              </textPath>
            </text>
          </svg>

          {/* Center arrow - animated */}
          <div className="absolute inset-0 flex items-center justify-center scroll-indicator">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
