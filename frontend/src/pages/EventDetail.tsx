
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  IndianRupee,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import IgnitiaLogo from "../components/brand/IgnitiaLogo";
import { fetchEventById } from "../lib/events";
import type { FestEvent } from "../types";

export default function EventDetail() {
  const { eventId } = useParams();

  const [event, setEvent] = useState<FestEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadEvent() {
      if (!eventId) {
        setError("Event ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        setEvent(null);

        const data = await fetchEventById(eventId);

        if (isActive) {
          setEvent(data);
        }
      } catch (err) {
        if (isActive) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load event."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadEvent();

    return () => {
      isActive = false;
    };
  }, [eventId]);

  if (loading) {
    return (
      <div className="section-container py-24 text-center text-white/60">
        Loading event details...
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="section-container py-24 text-center">
        <p className="text-rose-300 mb-6">
          {error || "Event not found."}
        </p>

        <Link to="/events" className="gold-button">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="section-container py-20">
      <Link
        to="/events"
        className="inline-flex items-center gap-2 text-ignitia-goldLight text-sm hover:underline"
      >
        ← Back to Events
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 mt-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ignitia-gold/40 bg-ignitia-gold/10 text-ignitia-goldLight text-xs uppercase tracking-[0.28em] font-semibold">
            <Sparkles size={12} className="animate-twinkle" />
            {event.category}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl gold-text mt-6 mb-6">
            {event.title}
          </h1>

          <p className="text-white/70 leading-8 mb-10 text-sm md:text-base">
            {event.description}
          </p>

          <div className="grid sm:grid-cols-2 gap-6 glass-card rounded-2xl p-6">
            <Info
              icon={<CalendarDays />}
              label="Date"
              value={event.date}
            />

            <Info
              icon={<Clock />}
              label="Time"
              value={event.time}
            />

            <Info
              icon={<MapPin />}
              label="Venue"
              value={event.venue}
            />

            <Info
              icon={<Users />}
              label="Team Size"
              value={event.teamSize}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card flash-sheen rounded-3xl p-8 md:p-10 relative overflow-hidden"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-ignitia-gold/80 tracking-[0.25em] text-xs uppercase mb-3">
                Registration Fee
              </p>

              <h2 className="text-5xl font-extrabold gold-text mb-8">
                ₹{event.fee}
              </h2>
            </div>

            <IgnitiaLogo size="md" animated />
          </div>

          <div className="border-t border-ignitia-gold/20 pt-7">
            <h3 className="font-serifDisplay font-bold text-ignitia-cream mb-5">
              Event Highlights
            </h3>

            <div className="flex flex-col gap-4">
              {event.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-white/75 text-sm"
                >
                  <CheckCircle2
                    size={17}
                    className="text-ignitia-goldLight shrink-0"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-ignitia-gold/20 mt-8 pt-7">
            <Link
              to={`/checkout/${event.id}`}
              className="gold-button w-full gap-2"
            >
              Take Participation <IndianRupee size={18} />
            </Link>

            <p className="text-center text-white/40 text-xs mt-4">
              Instant pass generation · Demo registration flow
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Info({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-4 items-start">
      <div className="text-ignitia-gold p-2 rounded-xl bg-ignitia-gold/10 border border-ignitia-gold/25">
        {icon}
      </div>

      <div>
        <p className="text-white/45 text-xs uppercase tracking-wider mb-1">
          {label}
        </p>

        <p className="text-ignitia-cream font-medium text-sm">
          {value}
        </p>
      </div>
    </div>
  );
}
