import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Short Term Rentals",
    subtitle: "Daily & Weekly Rentals Available",
    description: "At 168 Rentals, we offer flexible short-term car rentals with a quality fleet to suit every need. From premium vehicles for special occasions to reliable everyday cars, we make it easy to find the right ride.\n\nWith a fast booking process, well-maintained vehicles, and friendly service, we ensure a smooth, stress-free rental experience from start to finish.",
    href: "#short-term",
  },
  {
    title: "Long Term Rentals",
    subtitle: "Monthly Rentals Available",
    description: "At 168 Rentals, we offer flexible long-term car rental solutions tailored to both personal and business needs. Choose from our range of premium and reliable vehicles, ideal for extended travel, daily use, or a smart alternative to traditional leasing.\n\nWith simple booking, well-maintained vehicles, and dependable support, we make long-term renting easy, convenient, and stress-free—so you can drive with confidence for as long as you need.",
    href: "#long-term",
  },
  {
    title: "Flexible Pickup",
    subtitle: "Convenient pickup options to suit your schedule",
    description: "At 168 Rentals, we offer flexible pickup options designed to fit around your schedule. Whether you prefer a scheduled handover or an agreed pickup arrangement, we make collecting your vehicle simple and convenient.\n\nWith clear communication, smooth handovers, and a focus on efficiency, we ensure you can get on the road quickly and without hassle—when it suits you.",
    href: "#pickup",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0e0e0f]">
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left - Title */}
            <div>
              <h1 className="font-gloock text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                Our Services
              </h1>
            </div>

            {/* Right - Quote */}
            <div>
              <blockquote className="text-white/80 text-xl md:text-2xl leading-relaxed mb-6">
                "Thanks to 168 Rentals for making daily renting so easy and hassle-free. Highly recommended!"
              </blockquote>
              <Link
                href="/#about"
                className="inline-flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
              >
                <span className="w-8 h-[1px] bg-white/50 group-hover:w-12 transition-all" />
                Learn More About 168 Rentals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group bg-zinc-900/50 border border-zinc-800 rounded-lg p-8 min-h-[450px] flex flex-col hover:border-zinc-700 transition-colors"
              >
                <div className="mb-6">
                  <h3 className="text-white text-2xl font-medium mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm font-medium">
                    {service.subtitle}
                  </p>
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-sm leading-relaxed whitespace-pre-line">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
