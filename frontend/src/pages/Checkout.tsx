
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Ticket } from "lucide-react";

import { getCurrentUser, getSession } from "../lib/auth";
import { apiFetch } from "../lib/api";
import { fetchEventById } from "../lib/events";

import type { FestEvent, PaymentStatus } from "../types";

import IgnitiaLogo from "../components/brand/IgnitiaLogo";
import FestiveDivider from "../components/brand/FestiveDivider";

interface RegistrationResponse {
  message: string;
  registration: {
    id: string;
    payment_status: PaymentStatus;
  };
  payment: {
    status: PaymentStatus;
    amount: number;
    reference: string;
    mode: string;
  };
}

export default function Checkout() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const currentUser = getCurrentUser();
  const session = getSession();

  const [event, setEvent] = useState<FestEvent | null>(null);
  const [eventLoading, setEventLoading] = useState(true);
  const [eventError, setEventError] = useState("");

  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [course, setCourse] = useState(currentUser?.course || "");

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>("success");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch event details from PostgreSQL.
  useEffect(() => {
    let isActive = true;

    async function loadEvent() {
      if (!eventId) {
        setEventError("Event ID is missing.");
        setEventLoading(false);
        return;
      }

      try {
        setEventLoading(true);
        setEventError("");

        const data = await fetchEventById(eventId);

        if (isActive) {
          setEvent(data);
        }
      } catch (err) {
        if (isActive) {
          setEventError(
            err instanceof Error
              ? err.message
              : "Unable to load event details."
          );
        }
      } finally {
        if (isActive) {
          setEventLoading(false);
        }
      }
    }

    loadEvent();

    return () => {
      isActive = false;
    };
  }, [eventId]);

  // Login check.
  if (!session?.token) {
    return (
      <div className="section-container py-24 text-center">
        <h2 className="font-display text-3xl gold-text mb-4">
          LOGIN REQUIRED
        </h2>

        <p className="text-white/60 mb-6">
          Please log in before registering for an event.
        </p>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="gold-button"
        >
          Login / Register
        </button>
      </div>
    );
  }

  if (eventLoading) {
    return (
      <div className="section-container py-24 text-center text-white/60">
        Loading checkout details...
      </div>
    );
  }

  if (eventError || !event) {
    return (
      <div className="section-container py-24 text-center">
        <p className="text-rose-300 mb-6">
          {eventError || "Event not found."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/events")}
          className="gold-button"
        >
          Back to Events
        </button>
      </div>
    );
  }

  const handlePayment = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    if (loading) return;

    if (!name.trim() || !email.trim() || !course.trim()) {
      setError("Please complete all participant details.");
      return;
    }

    setLoading(true);

    try {
      const response = await apiFetch<RegistrationResponse>(
        "/registrations",
        {
          method: "POST",
          body: JSON.stringify({
            eventId: event.id,
            participantName: name.trim(),
            email: email.trim(),
            course: course.trim(),
            paymentStatus,
          }),
        }
      );

      if (!response.registration?.id) {
        throw new Error(
          "The server did not return a registration ID."
        );
      }

      navigate(`/payment/${response.registration.id}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to process your registration. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-container py-20">
      <div className="text-center mb-12">
        <p className="text-ignitia-goldLight tracking-[0.4em] text-xs font-semibold uppercase mb-3">
          Complete Your Registration
        </p>

        <h1 className="font-display text-4xl md:text-6xl gold-text">
          CHECKOUT
        </h1>

        <FestiveDivider />
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <form
          onSubmit={handlePayment}
          className="glass-card rounded-3xl p-7 md:p-9"
        >
          <h2 className="font-serifDisplay text-xl font-bold text-ignitia-cream mb-8">
            Participant Details
          </h2>

          <div className="space-y-6">
            <Field
              label="Full Name"
              value={name}
              onChange={setName}
              placeholder="Enter your full name"
            />

            <Field
              label="Email Address"
              value={email}
              onChange={setEmail}
              placeholder="Enter your email"
              type="email"
            />

            <Field
              label="Course / Branch"
              value={course}
              onChange={setCourse}
              placeholder="Example: B.Tech CSE"
            />
          </div>

          <div className="mt-9">
            <h3 className="font-semibold text-ignitia-goldLight mb-2">
              Dummy Payment Gateway
            </h3>

            <p className="text-white/50 text-xs mb-4">
              Choose an outcome to demonstrate the payment flow. No real
              money will be transferred.
            </p>

            <div className="space-y-3">
              <label className="flex items-center gap-3 glass-card p-4 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentStatus === "success"}
                  onChange={() => setPaymentStatus("success")}
                  className="accent-ignitia-gold"
                />

                <span className="text-sm">
                  Simulate Successful Payment
                </span>
              </label>

              <label className="flex items-center gap-3 glass-card p-4 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentStatus === "failed"}
                  onChange={() => setPaymentStatus("failed")}
                  className="accent-ignitia-magenta"
                />

                <span className="text-sm">
                  Simulate Failed Payment
                </span>
              </label>
            </div>
          </div>

          {error && (
            <p className="mt-5 text-sm text-rose-300 bg-rose-500/15 border border-rose-400/30 rounded-xl p-3">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            type="submit"
            className="gold-button w-full mt-9 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : "Continue to Payment"}
          </button>
        </form>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card flash-sheen rounded-3xl p-7 md:p-9 h-fit"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex gap-3 items-center">
              <Ticket className="text-ignitia-gold" />

              <h2 className="font-serifDisplay text-xl font-bold">
                Order Summary
              </h2>
            </div>

            <IgnitiaLogo size="sm" animated={false} />
          </div>

          <div className="border-b border-ignitia-gold/20 pb-6">
            <p className="text-xs text-white/45 tracking-wider uppercase mb-2">
              Event
            </p>

            <h3 className="text-2xl gold-text font-bold font-serifDisplay">
              {event.title}
            </h3>

            <p className="text-white/55 text-sm mt-2">
              {event.date} · {event.venue}
            </p>
          </div>

          <div className="space-y-5 py-7">
            <div className="flex justify-between text-sm text-white/70">
              <span>Registration Fee</span>
              <span>₹{event.fee}</span>
            </div>

            <div className="flex justify-between text-sm text-white/70">
              <span>Convenience Fee</span>
              <span>₹0</span>
            </div>
          </div>

          <div className="border-t border-ignitia-gold/20 pt-6 flex justify-between items-center">
            <span className="font-bold">Total Amount</span>

            <span className="text-3xl gold-text font-extrabold">
              ₹{event.fee}
            </span>
          </div>

          <div className="mt-8 flex gap-3 items-start text-white/45 text-xs">
            <ShieldCheck size={20} className="text-ignitia-gold shrink-0" />

            This is a demonstration payment flow. No real money will be
            transferred.
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm text-white/75 mb-2">
        {label}
      </label>

      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-black/50 border border-ignitia-gold/25 rounded-xl p-4 text-sm outline-none focus:border-ignitia-goldLight focus:shadow-[0_0_18px_rgba(231,184,63,0.2)] transition"
      />
    </div>
  );
}
