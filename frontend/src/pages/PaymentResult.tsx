
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Printer,
  ArrowLeft,
} from "lucide-react";
import { apiFetch } from "../lib/api";
import { getSession } from "../lib/auth";
import type { PaymentStatus, Registration } from "../types";
import IgnitiaLogo from "../components/brand/IgnitiaLogo";

interface RegistrationRow {
  id: string;
  event_id: string;
  event_title: string;
  participant_name: string;
  email: string;
  course: string;
  fee: number | string;
  payment_status: PaymentStatus;
  ticket_code: string | null;
  created_at: string;
}

function mapRegistration(row: RegistrationRow): Registration {
  return {
    id: row.id,
    eventId: row.event_id,
    eventTitle: row.event_title,
    participantName: row.participant_name,
    email: row.email,
    course: row.course,
    fee: Number(row.fee),
    paymentStatus: row.payment_status,
    ticketCode: row.ticket_code,
    createdAt: row.created_at,
  };
}

export default function PaymentResult() {
  const { registrationId } = useParams();
  const session = getSession();

  const [registration, setRegistration] = useState<Registration | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadRegistration = async () => {
      if (!session?.token || !registrationId) {
        setError("Please log in to view this registration.");
        setLoading(false);
        return;
      }

      try {
        const row = await apiFetch<RegistrationRow>(
          `/registrations/${encodeURIComponent(registrationId)}`
        );

        if (active) {
          setRegistration(mapRegistration(row));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to retrieve registration."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRegistration();

    return () => {
      active = false;
    };
  }, [registrationId, session?.token]);

  if (loading) {
    return (
      <div className="section-container py-24 text-center text-white/60">
        Loading payment result...
      </div>
    );
  }

  if (error || !registration) {
    return (
      <div className="section-container py-24 text-center">
        <XCircle size={55} className="text-rose-400 mx-auto mb-5" />
        <h2 className="font-display text-3xl gold-text mb-4">
          REGISTRATION NOT FOUND
        </h2>
        <p className="text-white/60 mb-7">
          {error || "We could not find this registration."}
        </p>
        <Link to="/profile" className="gold-button">
          Go to Profile
        </Link>
      </div>
    );
  }

  const success =
    registration.paymentStatus === "success" &&
    Boolean(registration.ticketCode);

  return (
    <div className="section-container py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center"
      >
        {success ? (
          <CheckCircle2
            size={84}
            className="text-emerald-400 mx-auto mb-6 drop-shadow-[0_0_20px_rgba(52,211,153,0.45)]"
          />
        ) : (
          <XCircle
            size={84}
            className="text-rose-400 mx-auto mb-6 drop-shadow-[0_0_20px_rgba(251,113,133,0.45)]"
          />
        )}

        <h1 className="font-display text-4xl md:text-5xl gold-text mb-4">
          {success ? "PAYMENT SUCCESSFUL" : "PAYMENT FAILED"}
        </h1>

        <p className="text-white/60 mb-12">
          {success
            ? "Your registration has been confirmed. Your golden entry pass is ready."
            : "Your payment was not completed. Your registration is not confirmed."}
        </p>

        {success && (
          <div
            id="ignitia-ticket"
            className="glass-card flash-sheen rounded-3xl p-8 text-left border-2 border-ignitia-gold/55 shadow-goldBright"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="font-display text-2xl gold-text">
                  IGNITIA
                </h2>
                <p className="text-xs tracking-[0.25em] text-ignitia-goldLight/75 uppercase">
                  Official Golden Entry Pass
                </p>
              </div>

              <IgnitiaLogo size="md" withHalo animated={false} />
            </div>

            <div className="border-y border-dashed border-ignitia-gold/45 py-7 space-y-5">
              <div>
                <p className="text-xs text-white/45 uppercase tracking-wider">
                  Participant
                </p>
                <h3 className="text-xl font-bold text-ignitia-cream mt-1">
                  {registration.participantName}
                </h3>
              </div>

              <div>
                <p className="text-xs text-white/45 uppercase tracking-wider">
                  Event
                </p>
                <h3 className="text-lg gold-text-crisp font-bold mt-1">
                  {registration.eventTitle}
                </h3>
              </div>

              <div>
                <p className="text-xs text-white/45 uppercase tracking-wider">
                  Course
                </p>
                <p className="mt-1 text-white/85">
                  {registration.course}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="text-xs text-white/45 uppercase tracking-wider">
                    Amount
                  </p>
                  <p className="mt-1 font-bold text-ignitia-goldLight">
                    ₹{registration.fee}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/45 uppercase tracking-wider">
                    Status
                  </p>
                  <p className="text-emerald-400 font-semibold mt-1">
                    CONFIRMED
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-7 text-center">
              <p className="text-xs text-white/45 tracking-widest uppercase">
                Ticket Reference
              </p>

              <p className="font-mono tracking-[0.3em] gold-text text-lg font-bold mt-2 break-all">
                {registration.ticketCode}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {success && (
            <button
              type="button"
              onClick={() => window.print()}
              className="gold-button gap-2"
            >
              <Printer size={17} />
              Print Ticket
            </button>
          )}

          <Link
            to={
              success
                ? "/profile"
                : `/checkout/${registration.eventId}`
            }
            className="royal-button gap-2"
          >
            <ArrowLeft size={17} />
            {success ? "My Profile" : "Try Again"}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
