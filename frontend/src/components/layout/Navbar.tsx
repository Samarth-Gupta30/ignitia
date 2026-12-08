import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Sparkles, UserRound } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import IgnitiaLogo from "../brand/IgnitiaLogo";
import { getCurrentUser } from "../../lib/auth";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Profile", path: "/profile" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useLocation(); // ensures Navbar re-renders on route change after login/logout
  const currentUser = getCurrentUser();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#07060D]/80 backdrop-blur-xl border-b border-ignitia-gold/25 shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
      {/* Subtle top festive accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-ignitia-magenta via-ignitia-goldLight to-ignitia-teal opacity-80" />

      <div className="section-container h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <IgnitiaLogo
            size="sm"
            className="group-hover:scale-110 transition-transform duration-300"
          />
          <div className="flex flex-col">
            <span className="font-display text-xl md:text-2xl font-bold gold-text tracking-[0.2em] leading-none">
              IGNITIA
            </span>
            <span className="text-[9px] tracking-[0.35em] text-ignitia-gold/70 uppercase mt-1">
              2026 Edition
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-wider uppercase transition-colors hover:text-ignitia-goldLight ${
                  isActive ? "text-ignitia-goldLight" : "text-white/75"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-ignitia-orange via-ignitia-goldLight to-ignitia-magenta shadow-[0_0_12px_rgba(255,224,138,0.8)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

                    {currentUser ? (
            <Link to="/profile" className="gold-button text-sm px-6 py-2.5 gap-2">
              <UserRound size={15} />
              {currentUser.name}
            </Link>
          ) : (
            <Link to="/login" className="gold-button text-sm px-6 py-2.5 gap-2">
              <Sparkles size={15} />
              Login / Register
            </Link>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded-lg border border-ignitia-gold/30 text-ignitia-gold hover:bg-ignitia-gold/10 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-[#0A0814]/95 backdrop-blur-xl border-t border-ignitia-gold/25"
          >
            <div className="flex flex-col p-6 gap-5">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-widest text-white/80 hover:text-ignitia-goldLight transition py-1"
                >
                  {link.name}
                </Link>
              ))}
                            <Link
                to={currentUser ? "/profile" : "/login"}
                onClick={() => setOpen(false)}
                className="gold-button text-sm py-3 mt-2"
              >
                {currentUser ? currentUser.name : "Login / Register"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
