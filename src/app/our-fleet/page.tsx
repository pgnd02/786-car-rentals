"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Brand logos from the original site
const brandLogos = [
  { name: "Lamborghini", src: "https://ext.same-assets.com/3909856524/3272894335.png" },
  { name: "Ferrari", src: "https://ext.same-assets.com/3909856524/3008427724.png" },
  { name: "BMW", src: "https://ext.same-assets.com/3909856524/2042643445.png" },
  { name: "Porsche", src: "https://ext.same-assets.com/3909856524/2257468623.png" },
  { name: "Maserati", src: "https://ext.same-assets.com/3909856524/530754167.png" },
];

// Vehicle type interfaces
interface BaseVehicle {
  name: string;
  image: string;
}

interface DailyVehicle extends BaseVehicle {
  priceShortTerm: number;
  priceLongTerm: number;
}

interface LuxuryVehicle extends BaseVehicle {
  priceDaily: number;
  deposit: number;
}

type Vehicle = DailyVehicle | LuxuryVehicle;

// Type guards
function isLuxuryVehicle(vehicle: Vehicle): vehicle is LuxuryVehicle {
  return 'priceDaily' in vehicle && 'deposit' in vehicle;
}

function isDailyVehicle(vehicle: Vehicle): vehicle is DailyVehicle {
  return 'priceShortTerm' in vehicle && 'priceLongTerm' in vehicle;
}

// Vehicle categories and cars with prices
const vehicleCategories: Record<string, Vehicle[]> = {
  sedan: [
    { name: "2018 TOYOTA COROLLA", image: "https://ugc.same-assets.com/YnByJGhdRHHJjbA8DxvQrvz3GlcOE5G_.png", priceShortTerm: 290, priceLongTerm: 250 },
    { name: "2019 MG MG3", image: "https://ugc.same-assets.com/qeamA_jSa_7E640tCmFj4AI9k7BZnlIU.png", priceShortTerm: 250, priceLongTerm: 230 },
    { name: "2019 MG ZS", image: "https://ugc.same-assets.com/6KYgWu3ND_p17_uWw3TBzDGrZlpI88JZ.png", priceShortTerm: 250, priceLongTerm: 230 },
  ],
  sports: [
    { name: "2024 Lamborghini Huracan", image: "/images/lamborghini.png", priceDaily: 2500, deposit: 25000 },
    { name: "2020 Lamborghini Urus", image: "/images/lamborghini-urus.png", priceDaily: 2500, deposit: 25000 },
  ],
  suv: [
    { name: "MG HS", image: "/images/suv.png", priceShortTerm: 250, priceLongTerm: 230 },
    { name: "Mazda CX5", image: "/images/suv.png", priceShortTerm: 250, priceLongTerm: 230 },
  ],
};

type CategoryKey = keyof typeof vehicleCategories;

export default function OurFleetPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("sedan");

  const categories = [
    { id: "sedan" as CategoryKey, label: "DAILY" },
    { id: "sports" as CategoryKey, label: "LUXURY" },
    { id: "suv" as CategoryKey, label: "SUV" },
  ];

  return (
    <main className="min-h-screen bg-black">
      <Header />

      {/* Hero Section with Features - Dark Background with Car */}
      <section className="relative min-h-[500px] md:min-h-[600px] flex items-end overflow-hidden">
        {/* Background Image - Mercedes/Luxury Car */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/merc-hero.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        </div>

        {/* Feature Cards */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 pt-40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {/* Full Tank of Fuel */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-white/30 flex items-center justify-center bg-transparent">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-3 text-[#ffffff]">
                Full Tank Of Fuel
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
                All vehicles are provided with a full tank of fuel, so you can hit the road immediately upon delivery.
              </p>
            </div>

            {/* A+ Condition Vehicles */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-white/30 flex items-center justify-center bg-transparent">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-3 text-[#ffffff]">
                A+ Condition Vehicles
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
                We prioritise quality over quantity, offering a range of meticulously maintained vehicles.
              </p>
            </div>

            {/* Vehicle Drop off Available */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-white/30 flex items-center justify-center bg-transparent">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-3 text-[#ffffff]">
                Vehicle Drop off Available
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
                We come to you—your vehicle delivered with a friendly, hassle-free handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos Section */}
      <section className="py-8 md:py-10 bg-[#000000]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-center gap-6 md:gap-12 flex-wrap">
            {brandLogos.map((brand) => (
              <img
                key={brand.name}
                src={brand.src}
                alt={brand.name}
                className="h-12 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Categories Section with Prices */}
      <section className="bg-black py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-gloock text-white mb-4">Our Fleet & Pricing</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Choose from our premium selection of vehicles. All prices include insurance and roadside assistance.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex justify-center gap-2 md:gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 md:px-8 py-3 text-xs md:text-sm font-medium tracking-wider transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-white text-black rounded-full"
                    : "bg-transparent text-white/50 hover:text-white"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Vehicle Grid with Prices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {vehicleCategories[activeCategory].map((car, index) => {
              return (
                <div
                  key={`${car.name}-${index}`}
                  className="group bg-zinc-900/50 rounded-xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300"
                >
                  {/* Car Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Car Details & Pricing */}
                  <div className="p-5">
                    <h3 className="text-white text-lg font-semibold mb-4 2xl:text-[17px]">
                      {car.name}
                    </h3>

                    {/* Pricing Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {isLuxuryVehicle(car) ? (
                        <>
                          <div className="bg-black/50 rounded-lg p-3 text-center">
                            <p className="text-white/50 text-xs uppercase tracking-wide mb-1">DAILY</p>
                            <p className="text-white text-xl font-bold">${car.priceDaily}</p>
                            <p className="text-white/40 text-xs">24 HOURS</p>
                          </div>
                          <div className="bg-black/50 rounded-lg p-3 text-center">
                            <p className="text-white/50 text-xs uppercase tracking-wide mb-1">DEPOSIT</p>
                            <p className="text-white text-xl font-bold">${(car.deposit / 1000).toFixed(0)}K</p>
                            <p className="text-white/40 text-xs">REFUNDABLE</p>
                          </div>
                        </>
                      ) : isDailyVehicle(car) ? (
                        <>
                          <div className="bg-black/50 rounded-lg p-3 text-center">
                            <p className="text-white/50 text-xs uppercase tracking-wide mb-1">Short Term</p>
                            <p className="text-white text-xl font-bold">${car.priceShortTerm}</p>
                            <p className="text-white/40 text-xs">per week</p>
                          </div>
                          <div className="bg-black/50 rounded-lg p-3 text-center">
                            <p className="text-white/50 text-xs uppercase tracking-wide mb-1">Long Term</p>
                            <p className="text-white text-xl font-bold">${car.priceLongTerm}</p>
                            <p className="text-white/40 text-xs">per week</p>
                          </div>
                        </>
                      ) : null}
                    </div>

                    {/* Book Button */}
                    <Link
                      href="/contact"
                      className="block w-full text-center bg-white text-black py-3 rounded-full font-medium text-sm hover:bg-white/90 transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pricing Note */}
          <div className="mt-12 text-center">
            <p className="text-white/40 text-sm">
              * Prices are in AUD. Long-term rental discounts available. Contact us for custom quotes.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
