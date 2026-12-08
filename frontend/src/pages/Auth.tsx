
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";
import IgnitiaLogo from "../components/brand/IgnitiaLogo";
import FestiveDivider from "../components/brand/FestiveDivider";
import { loginUser, registerUser } from "../lib/auth";

export default function Auth() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (loading) return;

    setLoading(true);

    try {
      if (mode === "register") {
        await registerUser({ name, email, course, password });
      } else {
        await loginUser(email, password);
      }

      navigate("/profile");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Authentication failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    setError("");
  };

  return (
    <div className="section-container py-20 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card flash-sheen rounded-3xl p-8 md:p-10 w-full max-w-md"
      >
        <div className="flex flex-col items-center text-center mb-6">
          <IgnitiaLogo size="md" withHalo />
          <h1 className="font-display text-3xl gold-text mt-4">
            {mode === "login" ? "WELCOME BACK" : "JOIN IGNITIA"}
          </h1>
          <FestiveDivider className="w-full" />
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-black/50 border border-ignitia-gold/25 mb-6">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
              mode === "login"
                ? "bg-ignitia-gold text-black"
                : "text-white/70"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
              mode === "register"
                ? "bg-ignitia-gold text-black"
                : "text-white/70"
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <p className="mb-4 text-xs text-rose-300 bg-rose-500/15 border border-rose-400/30 rounded-xl p-3">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                autoComplete="name"
                className="w-full bg-black/50 border border-ignitia-gold/25 rounded-xl p-3.5 text-sm outline-none focus:border-ignitia-goldLight"
              />

              <input
                required
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                placeholder="Course / Branch (e.g. B.Tech CSE)"
                className="w-full bg-black/50 border border-ignitia-gold/25 rounded-xl p-3.5 text-sm outline-none focus:border-ignitia-goldLight"
              />
            </>
          )}

          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            autoComplete="email"
            className="w-full bg-black/50 border border-ignitia-gold/25 rounded-xl p-3.5 text-sm outline-none focus:border-ignitia-goldLight"
          />

          <input
            required
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 8 chars)"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            className="w-full bg-black/50 border border-ignitia-gold/25 rounded-xl p-3.5 text-sm outline-none focus:border-ignitia-goldLight"
          />

          <button
            type="submit"
            disabled={loading}
            className="gold-button w-full gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {mode === "login" ? <LogIn size={17} /> : <UserPlus size={17} />}
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
