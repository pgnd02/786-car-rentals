import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Short Term Rentals",
    description:
      "Discover premium short-term car rentals with our luxury fleet. Perfect for business trips, events, or special occasions, we offer flexible terms, exceptional vehicles, and unparalleled service to elevate your journey.",
  },
  {
    title: "Long Term Rentals",
    description:
      "Experience long-term luxury car rentals designed for convenience. Ideal for business or personal use, with premium vehicles, flexible plans, and personalised service.",
  },
  {
    title: "Flexible Pickup Options",
    description:
      "We offer flexible vehicle pickup options designed to fit around your schedule. Whether you prefer to collect your vehicle from our designated location or arrange an agreed pickup time, we make the process simple and hassle-free.",
  },
  {
    title: "Low Rates, No Hidden Fees",
    description:
      "We offer competitive pricing with complete transparency. What you see is what you pay—no surprise charges, no hidden costs.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 px-6"
      style={{
        backgroundImage:
          "url('https://ext.same-assets.com/3909856524/3192214907.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Left Column - Company Info */}
          <div>
            <p className="text-white/60 text-sm mb-2">168 Rentals</p>
            <h2 className="font-gloock text-3xl md:text-4xl text-white leading-tight mb-6">
              High Quality Vehicles
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-8">
              Welcome to 168 Rentals, your go-to provider for premium rental vehicles. With a focus on quality, reliability, and customer care, we ensure every trip is effortless and enjoyable.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 bg-zinc-900 text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors group"
            >
              View Services
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {/* Right Columns - Services Grid */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-x-12 gap-y-10">
            {services.map((service) => (
              <div key={service.title} className="group cursor-pointer">
                <h3 className="text-white text-lg font-medium mb-3">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
