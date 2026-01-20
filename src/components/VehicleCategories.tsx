import Link from "next/link";

// REPLACE THESE IMAGE URLS WITH YOUR OWN IMAGES
const DAILY_SEDAN_IMAGE = "/images/daily-sedan.png";
const LUXURY_IMAGE = "/images/lamborghini.png";
const SUV_VAN_IMAGE = "/images/suv.png";

const categories = [
  {
    name: "Daily",
    image: DAILY_SEDAN_IMAGE,
    large: true,
  },
  {
    name: "Luxury",
    image: LUXURY_IMAGE,
    large: false,
  },
  {
    name: "SUV/Van",
    image: SUV_VAN_IMAGE,
    large: false,
  },
];

export default function VehicleCategories() {
  return (
    <section className="bg-[#0e0e0f] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Sedan - Large Card */}
          <Link
            href="/our-fleet"
            className="group relative rounded-lg overflow-hidden h-[400px] md:h-[500px]"
            style={{
              backgroundImage: `url('${categories[0].image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-white text-xl font-medium">
                {categories[0].name}
              </h3>
              <p className="text-white/70 text-sm">View Fleet</p>
            </div>
          </Link>

          {/* Right Column - Sports Vehicle & SUV */}
          <div className="grid gap-4">
            {categories.slice(1).map((category) => (
              <Link
                key={category.name}
                href="/our-fleet"
                className="group relative rounded-lg overflow-hidden h-[190px] md:h-[242px]"
                style={{
                  backgroundImage: `url('${category.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-medium">
                    {category.name}
                  </h3>
                  <p className="text-white/70 text-sm">View Fleet</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
