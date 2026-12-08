
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Calendar,
  MapPin,
  Flame,
} from "lucide-react";
import { Link } from "react-router-dom";

import CategoryCard from "../components/events/CategoryCard";
import EventCard from "../components/events/EventCard";
import IgnitiaLogo from "../components/brand/IgnitiaLogo";
import FestiveDivider from "../components/brand/FestiveDivider";
import FestiveMarquee from "../components/brand/FestiveMarquee";

import { categories } from "../data/events";
import { fetchEvents } from "../lib/events";
import type { FestEvent } from "../types";

export default function Home() {
  const [events, setEvents] = useState<FestEvent[]>([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState("");

  // Fetch featured events from PostgreSQL through the backend API.
  useEffect(() => {
    let isActive = true;

    async function loadEvents() {
      try {
        const data = await fetchEvents();

        if (isActive) {
          setEvents(data);
          setEventsError("");
        }
      } catch (error) {
        console.error("Unable to load featured events:", error);

        if (isActive) {
          setEventsError(
            error instanceof Error
              ? error.message
              : "Unable to load events."
          );
        }
      } finally {
        if (isActive) {
          setEventsLoading(false);
        }
      }
    }

    void loadEvents();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION WITH MUGHAL ARCH & FLASHING GOLD ENERGY */}
      <section className="relative min-h-[92vh] flex items-center justify-center text-center section-container py-14">

        {/* Ornate Mughal / Jharokha Arch Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 md:inset-x-12 top-6 bottom-6 max-w-5xl mx-auto flex items-center justify-center"
        >
          <svg
            viewBox="0 0 900 760"
            preserveAspectRatio="none"
            className="w-full h-full opacity-45"
          >
            <defs>
              <linearGradient
                id="archGoldGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#D61F5A" />
                <stop offset="35%" stopColor="#E7B83F" />
                <stop offset="50%" stopColor="#FFF5C0" />
                <stop offset="70%" stopColor="#EF5B24" />
                <stop offset="100%" stopColor="#0AA39A" />
              </linearGradient>
            </defs>

            <path
              d="M450 22 C 470 55, 530 75, 595 92 C 660 110, 745 145, 795 215 C 835 270, 845 340, 845 430 L 845 728 L 55 728 L 55 430 C 55 340, 65 270, 105 215 C 155 145, 240 110, 305 92 C 370 75, 430 55, 450 22 Z"
              fill="rgba(16, 12, 29, 0.35)"
              stroke="url(#archGoldGrad)"
              strokeWidth="2.5"
            />

            <path
              d="M450 42 C 468 72, 524 90, 586 106 C 646 122, 725 154, 772 218 C 808 268, 822 332, 822 425 L 822 710 L 78 710 L 78 425 C 78 332, 92 268, 128 218 C 175 154, 254 122, 314 106 C 376 90, 432 72, 450 42 Z"
              fill="none"
              stroke="#E7B83F"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
          </svg>
        </div>

        {/* Central Glowing Stage Aura */}
        <div
          aria-hidden="true"
          className="absolute w-[28rem] h-[28rem] rounded-full bg-gradient-to-tr from-ignitia-magenta/25 via-ignitia-gold/20 to-ignitia-teal/20 blur-[110px] animate-pulseGlow"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 max-w-4xl px-4"
        >
          {/* Official Ignitia Flame Emblem */}
          <div className="flex justify-center mb-9 mt-2">
            <IgnitiaLogo size="xl" withHalo animated />
          </div>

          {/* Festive Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-ignitia-gold/45 bg-black/50 backdrop-blur-md shadow-gold mb-7"
          >
            <Sparkles
              size={14}
              className="text-ignitia-goldLight animate-twinkle"
            />

            <span className="text-ignitia-goldLight uppercase tracking-[0.35em] text-[11px] md:text-xs font-semibold">
              The Celebration Begins · 18–19 Dec 2026
            </span>

            <Sparkles
              size={14}
              className="text-ignitia-goldLight animate-twinkle"
            />
          </motion.div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-8xl font-black gold-text leading-[1.08] tracking-wide">
            WELCOME TO
            <br />
            IGNITIA
          </h1>

          <p className="text-white/75 max-w-2xl mx-auto mt-7 leading-8 text-sm md:text-lg font-normal">
            Experience the extraordinary. A dazzling fusion of{" "}
            <span className="text-ignitia-goldLight font-semibold">
              innovation, live music, royal culture
            </span>{" "}
            and high-voltage campus energy.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            <Link to="/events" className="gold-button gap-2.5">
              Explore Events <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="royal-button gap-2">
              <Flame size={17} className="text-ignitia-gold" />
              Discover Ignitia
            </Link>
          </div>

          {/* Stage Quick Facts */}
          <div className="mt-12 inline-flex flex-wrap justify-center items-center gap-x-8 gap-y-3 px-6 py-3 rounded-2xl bg-black/45 border border-ignitia-gold/20 backdrop-blur-md text-xs text-white/70">
            <span className="flex items-center gap-2">
              <Calendar size={14} className="text-ignitia-gold" />
              Dec 18–19, 2026
            </span>

            <span className="hidden sm:inline text-ignitia-gold/40">
              ✦
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-ignitia-magenta" />
              PSIT Campus, Kanpur
            </span>

            <span className="hidden sm:inline text-ignitia-gold/40">
              ✦
            </span>

            <span className="flex items-center gap-2 text-ignitia-goldLight font-semibold">
              <Sparkles size={14} className="text-ignitia-teal" />
              Garam Masala Cultural Night
            </span>
          </div>
        </motion.div>
      </section>

      {/* ANIMATED FESTIVE MARQUEE */}
      <FestiveMarquee />

      {/* ABOUT INTRODUCTION */}
      <section className="section-container py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card flash-sheen rounded-3xl p-8 md:p-14 max-w-5xl mx-auto relative overflow-hidden"
        >
          <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-ignitia-magenta/20 blur-3xl pointer-events-none" />

          <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-ignitia-teal/20 blur-3xl pointer-events-none" />

          <p className="text-ignitia-goldLight tracking-[0.4em] text-xs font-semibold uppercase mb-4">
            More Than A Fest
          </p>

          <h2 className="font-display text-3xl md:text-5xl gold-text">
            A World of Possibilities
          </h2>

          <FestiveDivider />

          <p className="max-w-3xl mx-auto text-white/70 leading-8 text-sm md:text-base">
            From high-stakes algorithmic battles and futuristic AI showcases
            to electrifying Indo-disco cultural nights, Ignitia unites fearless
            creators, artists, and performers under one blazing golden sky.
          </p>
        </motion.div>
      </section>

      {/* CATEGORIES */}
      <section className="section-container py-14">
        <div className="text-center mb-14">
          <p className="text-ignitia-gold tracking-[0.4em] text-xs uppercase font-semibold mb-3">
            Find Your Experience
          </p>

          <h2 className="font-display text-3xl md:text-5xl gold-text">
            Explore The Fest
          </h2>

          <FestiveDivider />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              description={category.description}
              category={category.id}
              symbol={category.symbol}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* FEATURED EVENTS - FETCHED FROM POSTGRESQL */}
      <section className="section-container py-20">
        <div className="flex justify-between items-end mb-12 gap-4 flex-wrap">
          <div>
            <p className="text-ignitia-gold tracking-[0.4em] text-xs uppercase font-semibold mb-3">
              Don't Miss Out
            </p>

            <h2 className="font-display text-3xl md:text-5xl gold-text">
              Featured Events
            </h2>
          </div>

          <Link
            to="/events"
            className="royal-button px-5 py-2.5 text-xs uppercase tracking-widest gap-2"
          >
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {eventsLoading ? (
            <p className="text-white/60 col-span-full text-center py-12">
              Loading featured events...
            </p>
          ) : eventsError ? (
            <p className="text-rose-300 col-span-full text-center py-12">
              {eventsError}
            </p>
          ) : events.length === 0 ? (
            <p className="text-white/60 col-span-full text-center py-12">
              No featured events available.
            </p>
          ) : (
            events.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          )}
        </div>
      </section>

      {/* POSTER GALLERY */}
      <section className="section-container py-20 pb-28">
        <div className="text-center mb-12">
          <p className="text-ignitia-gold tracking-[0.4em] text-xs uppercase font-semibold mb-3">
            Fest Memories &amp; Vibes
          </p>

          <h2 className="font-display text-3xl md:text-5xl gold-text">
            The Celebration
          </h2>

          <FestiveDivider />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="poster-frame flash-sheen rounded-3xl overflow-hidden relative group bg-ignitia-dark"
          >
            <img
              src="/images/garam-masala-1.jpg"
              alt="Garam Masala festival poster"
              className="w-full h-[460px] object-cover group-hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-6">
              <span className="text-[11px] uppercase tracking-[0.3em] text-ignitia-goldLight font-semibold">
                Royal Heritage Stage
              </span>

              <h3 className="font-serifDisplay text-xl font-bold text-white mt-1">
                Garam Masala · Starry Mughal Edition
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="poster-frame flash-sheen rounded-3xl overflow-hidden relative group bg-ignitia-dark"
          >
            <img
              src="/images/garam-masala-2.jpg"
              alt="Garam Masala second edition poster"
              className="w-full h-[460px] object-cover group-hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-6">
              <span className="text-[11px] uppercase tracking-[0.3em] text-ignitia-goldLight font-semibold">
                Indo-Disco Psychedelic Night
              </span>

              <h3 className="font-serifDisplay text-xl font-bold text-white mt-1">
                Garam Masala · Electric Wave Edition
              </h3>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
