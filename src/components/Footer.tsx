import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0e0e0f] py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Availability Badge */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
          <p className="text-white/80 text-sm">Get In Touch Today</p>
        </div>

        {/* Main CTA */}
        <Link href="/contact">
          <h2 className="font-gloock text-5xl md:text-7xl lg:text-8xl text-white hover:text-white/80 transition-colors cursor-pointer">
            Enquire Now
          </h2>
        </Link>

        {/* Instagram Link */}
        <Link
          href="https://www.instagram.com/168rentals/"
          target="_blank"
          className="inline-block mt-8 text-white/70 text-sm hover:text-white transition-colors"
        >
          Instagram
        </Link>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-24 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/50 text-xs uppercase tracking-wider">
          &copy; 2026. All rights reserved.
        </p>
        <p className="text-white/50 text-xs uppercase tracking-wider">
          Made by{" "}
          <Link
            href="#"
            className="underline hover:text-white transition-colors"
          >
            Established
          </Link>
        </p>
      </div>
    </footer>
  );
}
