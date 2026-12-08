import { motion } from "framer-motion";

interface IgnitiaLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  withHalo?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeClasses: Record<NonNullable<IgnitiaLogoProps["size"]>, string> = {
  sm: "w-9 h-9",
  md: "w-14 h-14",
  lg: "w-24 h-24",
  xl: "w-32 h-32 md:w-36 md:h-36",
};

export default function IgnitiaLogo({
  size = "md",
  withHalo = false,
  animated = true,
  className = "",
}: IgnitiaLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClasses[size]} ${className}`}
    >
      {/* Pulsing Golden Aura */}
      <motion.div
        aria-hidden="true"
        animate={
          animated
            ? { scale: [0.92, 1.12, 0.92], opacity: [0.45, 0.9, 0.45] }
            : undefined
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-gradient-to-tr from-ignitia-orange/35 via-ignitia-gold/45 to-ignitia-goldLight/30 blur-xl pointer-events-none"
      />

      {/* Rotating 8-Petal Starburst Halo inspired by the festival posters */}
      {withHalo && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)] animate-spinSlow opacity-65 pointer-events-none"
        >
          <defs>
            <linearGradient id="haloGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF0B3" />
              <stop offset="50%" stopColor="#E7B83F" />
              <stop offset="100%" stopColor="#EF5B24" />
            </linearGradient>
          </defs>
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="url(#haloGold)"
            strokeWidth="0.9"
            strokeDasharray="3 5"
          />
          <circle
            cx="60"
            cy="60"
            r="44"
            fill="none"
            stroke="#E7B83F"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = idx * 30;
            return (
              <g key={angle} transform={`rotate(${angle} 60 60)`}>
                <path
                  d="M60 4 L62 12 L60 15 L58 12 Z"
                  fill="url(#haloGold)"
                  opacity={idx % 2 === 0 ? 0.95 : 0.45}
                />
              </g>
            );
          })}
        </svg>
      )}

      {/* Official Ignitia Flame Icon with Flash Glint */}
      <motion.div
        animate={animated ? { y: [0, -5, 0] } : undefined}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <img
          src="/images/ignitia-logo.png"
          alt="Ignitia Flame Emblem"
          className="w-full h-full object-contain drop-shadow-[0_0_18px_rgba(231,184,63,0.65)]"
        />

        {/* Periodic Bright Flash Star Glint on Flame Core */}
        {animated && (
          <motion.span
            aria-hidden="true"
            animate={{
              opacity: [0, 0, 1, 0, 0],
              scale: [0.4, 0.4, 1.35, 0.4, 0.4],
              rotate: [0, 0, 45, 90, 90],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[42%] left-[52%] w-3.5 h-3.5 pointer-events-none"
          >
            <svg viewBox="0 0 24 24" className="w-full h-full fill-white drop-shadow-[0_0_10px_#FFF5C0]">
              <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
            </svg>
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
