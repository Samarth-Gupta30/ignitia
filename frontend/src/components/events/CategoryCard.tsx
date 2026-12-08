import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  title: string;
  description: string;
  category: string;
  symbol: string;
  index: number;
}

const ACCENT_ORBS = [
  "from-ignitia-teal/35 to-ignitia-gold/25",
  "from-ignitia-magenta/40 to-ignitia-orange/25",
  "from-ignitia-orange/35 to-ignitia-gold/25",
  "from-ignitia-purple/45 to-ignitia-teal/25",
  "from-ignitia-gold/40 to-ignitia-magenta/25",
];

export default function CategoryCard({
  title,
  description,
  category,
  symbol,
  index,
}: Props) {
  const navigate = useNavigate();
  const accent = ACCENT_ORBS[index % ACCENT_ORBS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.09, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={() => navigate(`/events/${category}`)}
      className="glass-card flash-sheen rounded-2xl p-7 cursor-pointer group relative overflow-hidden"
    >
      {/* Dynamic Jewel-Toned Stage Spotlight */}
      <div
        className={`absolute -right-10 -top-10 w-44 h-44 rounded-full bg-gradient-to-br ${accent} blur-3xl opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500`}
      />

      {/* Ornate Corner Filigree Accent */}
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 w-4 h-4 border-t border-r border-ignitia-gold/45 rounded-tr-md group-hover:border-ignitia-goldLight transition-colors"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-ignitia-gold/45 rounded-bl-md group-hover:border-ignitia-goldLight transition-colors"
      />

      <div className="relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-ignitia-gold/10 border border-ignitia-gold/35 flex items-center justify-center mb-7 group-hover:shadow-gold group-hover:border-ignitia-goldLight/70 transition-all">
          <span className="text-4xl gold-text leading-none">{symbol}</span>
        </div>

        <h3 className="font-serifDisplay text-xl font-bold text-ignitia-cream mb-2.5 group-hover:text-ignitia-goldLight transition-colors">
          {title}
        </h3>

        <p className="text-sm text-white/60 mb-7 leading-relaxed">
          {description}
        </p>

        <div className="flex justify-between items-center pt-4 border-t border-ignitia-gold/15">
          <span className="text-ignitia-goldLight text-xs uppercase tracking-[0.2em] font-semibold">
            Explore Events
          </span>

          <ArrowUpRight className="text-ignitia-gold group-hover:text-ignitia-goldLight group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
