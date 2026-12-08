import { motion } from "framer-motion";

const SPARKS = [
  { left: "8%", top: "78%", delay: 0, duration: 5.5, size: 5, color: "#FFF0B3" },
  { left: "16%", top: "62%", delay: 1.2, duration: 6.8, size: 4, color: "#E7B83F" },
  { left: "24%", top: "84%", delay: 0.6, duration: 5.2, size: 6, color: "#EF5B24" },
  { left: "34%", top: "72%", delay: 2.1, duration: 7.2, size: 4, color: "#FFF5DB" },
  { left: "44%", top: "88%", delay: 1.5, duration: 6.1, size: 5, color: "#E7B83F" },
  { left: "56%", top: "82%", delay: 0.4, duration: 5.9, size: 6, color: "#FFF0B3" },
  { left: "66%", top: "74%", delay: 2.5, duration: 6.5, size: 4, color: "#0AA39A" },
  { left: "76%", top: "86%", delay: 1.1, duration: 5.4, size: 5, color: "#E7B83F" },
  { left: "86%", top: "68%", delay: 1.9, duration: 6.7, size: 6, color: "#D61F5A" },
  { left: "92%", top: "80%", delay: 0.8, duration: 5.8, size: 4, color: "#FFF0B3" },
  { left: "14%", top: "24%", delay: 0.3, duration: 3.1, size: 7, twinkle: true, color: "#FFF3B0" },
  { left: "84%", top: "20%", delay: 1.4, duration: 2.8, size: 8, twinkle: true, color: "#FFF3B0" },
  { left: "72%", top: "42%", delay: 2.2, duration: 3.4, size: 6, twinkle: true, color: "#E7B83F" },
  { left: "26%", top: "38%", delay: 0.9, duration: 2.9, size: 6, twinkle: true, color: "#FFF0B3" },
];

export default function StageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Sweeping Concert Spotlights (Gold, Crimson, Teal) */}
      <div
        className="absolute -top-36 left-[12%] w-[26rem] h-[75vh] origin-top opacity-25 blur-3xl animate-beamSweep"
        style={{
          background:
            "conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(231,184,63,0.42) 18deg, transparent 36deg)",
        }}
      />
      <div
        className="absolute -top-36 right-[12%] w-[26rem] h-[75vh] origin-top opacity-20 blur-3xl animate-beamSweep"
        style={{
          animationDelay: "-3.5s",
          background:
            "conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(214,31,90,0.45) 18deg, transparent 36deg)",
        }}
      />
      <div
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[34rem] h-[80vh] origin-top opacity-15 blur-3xl animate-pulseGlow"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(10,163,154,0.38), rgba(239,91,36,0.18) 45%, transparent 75%)",
        }}
      />

      {/* Subtle Swirling Indo-Disco Wave Rings (inspired by Poster 2) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.07]"
      >
        <defs>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0AA39A" />
            <stop offset="50%" stopColor="#E7B83F" />
            <stop offset="100%" stopColor="#EF5B24" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D61F5A" />
            <stop offset="50%" stopColor="#E7B83F" />
            <stop offset="100%" stopColor="#5B287F" />
          </linearGradient>
        </defs>
        <path
          d="M-80 260 C 240 120, 480 420, 760 240 C 1040 60, 1260 360, 1540 190"
          fill="none"
          stroke="url(#waveGrad1)"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M-80 420 C 260 280, 500 580, 780 390 C 1060 200, 1280 510, 1540 340"
          fill="none"
          stroke="url(#waveGrad2)"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M-80 620 C 240 480, 520 740, 820 560 C 1100 390, 1300 690, 1540 530"
          fill="none"
          stroke="url(#waveGrad1)"
          strokeWidth="18"
          strokeLinecap="round"
        />
      </svg>

      {/* Rising Golden Embers & Twinkling Stage Flashes */}
      {SPARKS.map((spark, i) =>
        spark.twinkle ? (
          <motion.span
            key={`twinkle-${i}`}
            style={{ left: spark.left, top: spark.top }}
            animate={{
              opacity: [0.15, 1, 0.15],
              scale: [0.5, 1.35, 0.5],
              rotate: [0, 45, 90],
            }}
            transition={{
              duration: spark.duration,
              delay: spark.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute"
          >
            <svg
              width={spark.size * 2.2}
              height={spark.size * 2.2}
              viewBox="0 0 24 24"
              style={{ filter: `drop-shadow(0 0 8px ${spark.color})` }}
            >
              <path
                d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                fill={spark.color}
              />
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key={`ember-${i}`}
            style={{
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
              backgroundColor: spark.color,
              boxShadow: `0 0 12px ${spark.color}`,
            }}
            animate={{
              y: [0, -180, -340],
              x: [0, i % 2 === 0 ? 18 : -18, 0],
              opacity: [0, 0.9, 0],
              scale: [0.6, 1.2, 0.4],
            }}
            transition={{
              duration: spark.duration,
              delay: spark.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute rounded-full"
          />
        )
      )}
    </div>
  );
}
