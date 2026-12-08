import { Link } from "react-router-dom";
import { Camera, Mail, MapPin, Sparkles } from "lucide-react";
import IgnitiaLogo from "../brand/IgnitiaLogo";

export default function Footer() {
  return (
    <footer className="relative bg-[#05040A]/95 border-t border-ignitia-gold/25 pt-16 pb-8 overflow-hidden">
      <div className="festive-divider absolute top-0 left-0 right-0" />

      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <IgnitiaLogo size="sm" animated={false} />
              <h2 className="font-display text-3xl gold-text tracking-widest">
                IGNITIA
              </h2>
            </div>

            <p className="text-white/55 text-sm leading-7 max-w-sm">
              Where heritage meets electric innovation. Celebrate technology,
              music, culture, gaming and unforgettable stage energy at Ignitia.
            </p>
          </div>

          <div>
            <h3 className="text-ignitia-goldLight font-serifDisplay font-bold tracking-wider uppercase text-sm mb-5 flex items-center gap-2">
              <Sparkles size={14} className="text-ignitia-gold" />
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-white/60 text-sm">
              <Link to="/" className="hover:text-ignitia-goldLight transition">
                Home
              </Link>
              <Link to="/about" className="hover:text-ignitia-goldLight transition">
                About
              </Link>
              <Link to="/events" className="hover:text-ignitia-goldLight transition">
                Events
              </Link>
              <Link to="/profile" className="hover:text-ignitia-goldLight transition">
                Profile
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-ignitia-goldLight font-serifDisplay font-bold tracking-wider uppercase text-sm mb-5">
              Connect With Us
            </h3>

            <div className="flex flex-col gap-4 text-white/60 text-sm">
              <p className="flex items-center gap-3">
                <MapPin size={17} className="text-ignitia-gold shrink-0" />
                PSIT, Kanpur
              </p>

              <p className="flex items-center gap-3">
                <Mail size={17} className="text-ignitia-gold shrink-0" />
                Official fest contact
              </p>

              <p className="flex items-center gap-3">
                <Camera size={17} className="text-ignitia-gold shrink-0" />
                Instagram · @ignitia.fest
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-ignitia-gold/15 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/45">
          <span>© 2026 Ignitia. All rights reserved.</span>
          <span className="tracking-[0.25em] uppercase text-ignitia-gold/70">
            ✺ Crafted in Gold &amp; Rhythm ✺
          </span>
        </div>
      </div>
    </footer>
  );
}
