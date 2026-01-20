// REPLACE THESE IMAGE URLS WITH YOUR OWN IMAGES
const TOYOTA_COROLLA_IMAGE = "/images/toyota-corolla.png";
const MG3_IMAGE = "/images/mg3.png";
const MG_SZ_IMAGE = "/images/mg-zs.png";
const TOYOTA_CAMRY_IMAGE = "/images/toyota-camry.png";

const fleetCars = [
  {
    name: "Toyota Corolla",
    image: TOYOTA_COROLLA_IMAGE,
  },
  {
    name: "MG3",
    image: MG3_IMAGE,
  },
  {
    name: "MG SZ",
    image: MG_SZ_IMAGE,
  },
  {
    name: "Toyota Camry",
    image: TOYOTA_CAMRY_IMAGE,
  },
];

export default function FleetCars() {

  return (
    <section id="fleet" className="bg-[#0e0e0f] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-8">
          Our Most Popular Daily Cars
        </h2>

        {/* Cars Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {fleetCars.map((car) => (
            <div key={car.name} className="group cursor-pointer">
              <div
                className="relative aspect-[4/3] rounded-lg overflow-hidden bg-black transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${car.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <h3 className="text-white text-sm md:text-base font-medium mt-3">
                {car.name}
              </h3>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
