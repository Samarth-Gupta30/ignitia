
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";

import EventCard from "../components/events/EventCard";
import FestiveDivider from "../components/brand/FestiveDivider";

import { fetchEvents } from "../lib/events";
import type { FestEvent } from "../types";

const filters = [
  "all",
  "technical",
  "cultural",
  "gaming",
  "workshop",
  "competition",
] as const;

export default function Events() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [events, setEvents] = useState<FestEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const active = category || "all";

  useEffect(() => {
    let isActive = true;

    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchEvents();

        if (isActive) {
          setEvents(data);
        }
      } catch (err) {
        if (isActive) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load events."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadEvents();

    return () => {
      isActive = false;
    };
  }, []);

  const filteredEvents =
    active === "all"
      ? events
      : events.filter((event) => event.category === active);

  const handleFilterClick = (filter: string) => {
    navigate(filter === "all" ? "/events" : `/events/${filter}`);
  };

  return (
    <div className="section-container py-20">
      <div className="text-center mb-14">
        <p className="text-ignitia-goldLight tracking-[0.4em] text-xs font-semibold uppercase mb-4">
          Explore The Experiences
        </p>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl gold-text">
          FEST EVENTS
        </h1>

        <FestiveDivider />

        <p className="text-white/65 mt-4 max-w-xl mx-auto text-sm md:text-base">
          Choose your arena and claim your spot in Ignitia 2026.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-14">
        {filters.map((filter) => {
          const isSelected = active === filter;

          return (
            <button
              key={filter}
              onClick={() => handleFilterClick(filter)}
              className={`px-5 py-2.5 rounded-full border text-xs font-bold uppercase tracking-widest transition-all ${
                isSelected
                  ? "gold-button py-2.5 px-6 border-transparent"
                  : "border-ignitia-gold/30 bg-black/40 text-white/70 hover:border-ignitia-goldLight hover:text-ignitia-goldLight"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {loading && (
        <p className="text-center text-white/60 py-20">
          Loading events...
        </p>
      )}

      {!loading && error && (
        <p className="text-center text-rose-300 py-20">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredEvents.map((event) => (
              <motion.div layout key={event.id}>
                <EventCard event={event} />
              </motion.div>
            ))}
          </motion.div>

          {filteredEvents.length === 0 && (
            <p className="text-center text-white/50 py-20">
              No events available in this category.
            </p>
          )}
        </>
      )}
    </div>
  );
}
