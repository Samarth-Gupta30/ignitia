
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UserRound,
  Ticket,
  CircleCheck,
  CircleX,
  LogOut,
  LogIn,
} from "lucide-react";
import { getCurrentUser, getSession, logoutUser } from "../lib/auth";
import { apiFetch } from "../lib/api";
import type { PaymentStatus, Registration } from "../types";
import FestiveDivider from "../components/brand/FestiveDivider";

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

export default function Profile() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const session = getSession();

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadRegistrations = async () => {
      if (!session?.token) {
        setLoading(false);
        return;
      }

      try {
        const rows = await apiFetch<RegistrationRow[]>("/registrations/my");

        if (active) {
          setRegistrations(rows.map(mapRegistration));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your registrations."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRegistrations();

    return () => {
      active = false;
    };
  }, [session?.token]);

  const successful = registrations.filter(
    (item) => item.paymentStatus === "success"
  );

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="section-container py-20">
      <div className="mb-12">
        <p className="text-ignitia-goldLight text-xs font-semibold uppercase tracking-[0.4em] mb-3">
          Participant Dashboard
        </p>

        <h1 className="font-display text-4xl md:text-6xl gold-text">
          MY PROFILE
        </h1>

        <FestiveDivider className="!justify-start" />
      </div>

      {!session?.token ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <UserRound size={45} className="text-ignitia-gold mx-auto mb-5" />
          <h2 className="font-serifDisplay font-bold text-xl">
            Login required
          </h2>
          <p className="text-white/50 text-sm mt-3">
            Please log in to view your profile and registrations.
          </p>
          <Link to="/login" className="gold-button mt-7">
            <LogIn size={16} />
            Login / Register
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-7">
          <div className="glass-card flash-sheen rounded-3xl p-7 h-fit">
            <div className="w-20 h-20 rounded-full bg-ignitia-gold/15 border border-ignitia-gold/40 flex items-center justify-center mb-6 shadow-gold">
              <UserRound size={35} className="text-ignitia-goldLight" />
            </div>

            <h2 className="font-serifDisplay text-2xl font-bold text-ignitia-cream">
              {currentUser?.name || "Participant"}
            </h2>

            <p className="text-white/50 text-sm mt-2">
              {currentUser?.email || ""}
            </p>

            <div className="border-t border-ignitia-gold/20 mt-7 pt-6 space-y-5">
              <Detail
                label="Course"
                value={currentUser?.course || "Not provided"}
              />

              <Detail
                label="Total Registrations"
                value={String(registrations.length)}
              />

              <Detail
                label="Successful Payments"
                value={String(successful.length)}
              />
            </div>

            <div className="mt-7 pt-5 border-t border-ignitia-gold/20">
              <button
                type="button"
                onClick={handleLogout}
                className="royal-button w-full gap-2 text-sm py-2.5"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-7">
              <h2 className="font-serifDisplay text-xl font-bold text-ignitia-cream">
                My Registrations
              </h2>

              <Link
                to="/events"
                className="text-ignitia-goldLight text-sm hover:underline"
              >
                Explore Events →
              </Link>
            </div>

            {loading ? (
              <div className="glass-card rounded-2xl p-12 text-center text-white/60">
                Loading your registrations...
              </div>
            ) : error ? (
              <div className="glass-card rounded-2xl p-8 text-center">
                <p className="text-rose-300 text-sm">{error}</p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="gold-button mt-5"
                >
                  Retry
                </button>
              </div>
            ) : registrations.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <Ticket
                  size={45}
                  className="text-ignitia-gold mx-auto mb-5"
                />

                <h3 className="font-serifDisplay font-bold text-xl">
                  No registrations yet
                </h3>

                <p className="text-white/50 text-sm mt-3">
                  Your registered events and golden entry passes will appear
                  here.
                </p>

                <Link to="/events" className="gold-button mt-7">
                  Explore Events
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {registrations.map((registration) => {
                  const paid = registration.paymentStatus === "success";

                  return (
                    <motion.div
                      key={registration.id}
                      whileHover={{ x: 5 }}
                      className="glass-card flash-sheen rounded-2xl p-6"
                    >
                      <div className="flex justify-between gap-4 flex-wrap">
                        <div>
                          <h3 className="font-serifDisplay font-bold text-lg text-ignitia-cream">
                            {registration.eventTitle}
                          </h3>

                          <p className="text-white/45 text-xs mt-2">
                            {new Date(
                              registration.createdAt
                            ).toLocaleDateString()}
                          </p>
                        </div>

                        <div
                          className={`flex items-center gap-2 text-sm font-semibold ${
                            paid ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {paid ? (
                            <CircleCheck size={17} />
                          ) : (
                            <CircleX size={17} />
                          )}
                          {paid ? "Paid" : "Failed"}
                        </div>
                      </div>

                      <div className="border-t border-ignitia-gold/15 mt-5 pt-5 flex justify-between items-center">
                        <div>
                          <p className="text-xs text-white/45">
                            Registration Amount
                          </p>
                          <p className="text-ignitia-goldLight font-bold mt-1">
                            ₹{registration.fee}
                          </p>
                        </div>

                        {paid ? (
                          <Link
                            to={`/payment/${registration.id}`}
                            className="text-ignitia-goldLight text-sm flex items-center gap-2 hover:underline"
                          >
                            <Ticket size={16} />
                            View Ticket
                          </Link>
                        ) : (
                          <Link
                            to={`/checkout/${registration.eventId}`}
                            className="text-ignitia-goldLight text-sm hover:underline"
                          >
                            Try Again
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-white/45 uppercase tracking-wider">
        {label}
      </p>
      <p className="font-semibold text-ignitia-cream mt-1">{value}</p>
    </div>
  );
}
