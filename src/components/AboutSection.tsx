import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#0e0e0f] py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-24">
        {/* Left Column */}
        <div>
          <h2 className="font-gloock text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            About Us
          </h2>
          <Link
            href="#"
            className="inline-block mt-6 text-white/70 text-sm underline underline-offset-4 hover:text-white transition-colors"
          >
            Learn More
          </Link>
        </div>

        {/* Right Column */}
        <div className="space-y-6 text-white/80 text-base md:text-lg leading-relaxed">
          <p>
            168 Rentals is a Melbourne-based car rental company delivering reliable, flexible transport solutions designed to fit a wide range of lifestyles and occasions. From everyday commuting and vehicle replacements to special events and weekend escapes, we make renting simple, seamless, and stress-free—backed by attentive service from start to finish.
          </p>
          <p>
            At 168 Rentals, we specialise in premium driving experiences. Our carefully selected fleet of luxury vehicles is tailored to suit every preference, combining comfort, performance, and style. We take pride in the details, ensuring every rental meets the highest standards of quality while exceeding customer expectations at every touchpoint.
          </p>
          <p>
            The name 168 holds special significance in Asian culture, symbolising prosperity, success, and continuous growth. It reflects our commitment to progress, abundance, and delivering value to our customers—principles that guide everything we do.
          </p>
          <p>
            With a strong focus on trust, service excellence, and sophistication, 168 Rentals is your dependable partner for refined, modern car rental experiences on the road.
          </p>
        </div>
      </div>
    </section>
  );
}
