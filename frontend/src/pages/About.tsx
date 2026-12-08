import { motion } from "framer-motion";
import { Code2, Music, Trophy } from "lucide-react";
import IgnitiaLogo from "../components/brand/IgnitiaLogo";
import FestiveDivider from "../components/brand/FestiveDivider";

const experiences = [
  {
    icon: <Code2 size={28} />,
    title: "Innovation",
    text: "Discover cutting-edge technology, algorithmic battles, and bold engineering ideas.",
    accent: "from-ignitia-teal/30 to-ignitia-gold/15",
  },
  {
    icon: <Music size={28} />,
    title: "Culture",
    text: "Celebrate vibrant Indian artistry, live music, dance showcases, and Garam Masala nights.",
    accent: "from-ignitia-magenta/30 to-ignitia-orange/20",
  },
  {
    icon: <Trophy size={28} />,
    title: "Competition",
    text: "Challenge rivals across gaming, pitches, and stage arenas to claim championship glory.",
    accent: "from-ignitia-gold/30 to-ignitia-purple/25",
  },
];

export default function About() {
  return (
    <div className="section-container py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="flex justify-center mb-10">
          <IgnitiaLogo size="lg" withHalo animated />
        </div>

        <p className="text-ignitia-goldLight tracking-[0.4em] text-xs font-semibold uppercase mb-4">
          The Spirit of Ignitia
        </p>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl gold-text leading-tight">
          MORE THAN A FESTIVAL
        </h1>

        <FestiveDivider />

        <p className="text-white/70 leading-8 mt-6 max-w-2xl mx-auto text-sm md:text-base">
          Ignitia is a celebration of fearless ideas, luminous artistry, and
          unmatched campus energy. It brings thousands of students together
          through technology, cultural spectacles, workshops, and high-stakes
          competitions.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-7 mt-20">
        {experiences.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.14 }}
            whileHover={{ y: -8 }}
            className="glass-card flash-sheen p-8 rounded-2xl relative overflow-hidden"
          >
            <div
              className={`absolute -right-8 -top-8 w-36 h-36 rounded-full bg-gradient-to-br ${item.accent} blur-2xl`}
            />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-ignitia-gold/15 border border-ignitia-gold/40 flex items-center justify-center text-ignitia-goldLight mb-6 shadow-gold">
                {item.icon}
              </div>

              <h2 className="font-serifDisplay text-xl font-bold text-ignitia-cream mb-3">
                {item.title}
              </h2>

              <p className="text-white/60 text-sm leading-7">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
