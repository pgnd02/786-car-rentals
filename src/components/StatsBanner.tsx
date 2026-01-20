import Link from "next/link";

const STATS_BANNER_IMAGE = "/images/mercedes-blurred.jpg";

export default function StatsBanner() {
  return (
    <section className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${STATS_BANNER_IMAGE}')`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-center md:justify-between px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Availability */}
        <div className="text-center md:text-left mb-8 md:mb-0">
          <p className="text-white/80 text-xs uppercase tracking-wider mb-1">
            Availability
          </p>
          <div className="flex items-baseline gap-1">
            <span className="font-gloock text-6xl md:text-8xl text-white">
              24
            </span>
            <span className="text-white text-xl md:text-2xl">hour</span>
          </div>
        </div>

        {/* Vehicles Available */}
        <div className="text-center md:text-left mb-8 md:mb-0">
          <p className="text-white/80 text-xs uppercase tracking-wider mb-1">
            our selection
          </p>
          <span className="font-gloock text-6xl md:text-8xl text-white">
            20+
          </span>
        </div>

        {/* Accident Replacement */}
        <div className="text-center md:text-right">
          <h3 className="font-gloock text-3xl md:text-4xl lg:text-5xl text-white max-w-xs leading-tight">
            Luxury And Daily Vehicles Available Now
          </h3>
          <Link
            href="/contact"
            className="inline-block mt-4 bg-white/10 backdrop-blur-sm text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-white/20 transition-colors border border-white/20"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}
