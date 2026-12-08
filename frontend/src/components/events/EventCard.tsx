import { motion } from "framer-motion";
import { CalendarDays, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { FestEvent } from "../../types";
import IgnitiaLogo from "../brand/IgnitiaLogo";

interface Props {
  event: FestEvent;
}

export default function EventCard({ event }: Props) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -9, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/events/${event.category}/${event.id}`)}
      className="glass-card flash-sheen rounded-2xl overflow-hidden group cursor-pointer flex flex-col justify-between"
    >
      <div className="h-52 relative overflow-hidden bg-gradient-to-br from-ignitia-purple/60 via-ignitia-dark to-ignitia-magenta/40">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center relative">
            {/* Subtle Indo-disco radial rays */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(231,184,63,0.22),transparent_65%)]" />
            <IgnitiaLogo size="md" withHalo animated={false} />
            <span className="font-display text-sm tracking-[0.3em] gold-text-crisp mt-3">
              IGNITIA 2026
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0916] via-transparent to-black/30 pointer-events-none" />

        <span className="absolute top-3.5 left-3.5 bg-black/75 backdrop-blur-md border border-ignitia-gold/45 text-ignitia-goldLight text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
          <Sparkles size={11} className="text-ignitia-gold animate-twinkle" />
          {event.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serifDisplay text-xl font-bold text-ignitia-cream mb-2.5 group-hover:text-ignitia-goldLight transition-colors">
            {event.title}
          </h3>

          <p className="text-white/60 text-sm leading-6 mb-5 line-clamp-2">
            {event.description}
          </p>

          <div className="flex flex-col gap-2.5 text-white/65 text-xs mb-6">
            <span className="flex gap-2 items-center">
              <CalendarDays size={15} className="text-ignitia-gold shrink-0" />
              {event.date} · {event.time}
            </span>

            <span className="flex gap-2 items-center">
              <MapPin size={15} className="text-ignitia-gold shrink-0" />
              {event.venue}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ignitia-gold/20 pt-4">
          <span className="text-lg font-extrabold gold-text-crisp">
            ₹{event.fee}
          </span>

          <span className="flex gap-2 items-center text-xs uppercase tracking-wider font-semibold text-ignitia-gold group-hover:text-ignitia-goldLight transition">
            Explore{" "}
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform"
            />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
