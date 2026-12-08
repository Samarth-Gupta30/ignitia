/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ignitia: {
          black: "#07060D",
          dark: "#100C1D",
          card: "#141024",
          gold: "#E7B83F",
          goldLight: "#FFF0B3",
          goldDeep: "#A67312",
          orange: "#EF5B24",
          magenta: "#D61F5A",
          purple: "#5B287F",
          teal: "#0AA39A",
          cream: "#FFF5DB",
        },
      },

      fontFamily: {
        display: ['"Cinzel Decorative"', '"Cinzel"', "Georgia", "serif"],
        serifDisplay: ['"Cinzel"', "Georgia", "serif"],
        body: ['"Plus Jakarta Sans"', '"Inter"', "sans-serif"],
      },

      boxShadow: {
        gold: "0 0 30px rgba(231, 184, 63, 0.32)",
        goldBright: "0 0 45px rgba(255, 224, 138, 0.45)",
        glow: "0 0 45px rgba(239, 91, 36, 0.25)",
        magenta: "0 0 35px rgba(214, 31, 90, 0.3)",
      },

      animation: {
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        flashGlint: "flashGlint 3.2s ease-in-out infinite",
        twinkle: "twinkle 2s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        spinSlow: "spinSlow 36s linear infinite",
        beamSweep: "beamSweep 7s ease-in-out infinite alternate",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(0.98)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        flashGlint: {
          "0%, 60%": { transform: "translateX(-160%) skewX(-25deg)", opacity: "0" },
          "70%": { opacity: "0.85" },
          "85%, 100%": { transform: "translateX(260%) skewX(-25deg)", opacity: "0" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        beamSweep: {
          "0%": { transform: "rotate(-14deg) scaleY(1)" },
          "100%": { transform: "rotate(14deg) scaleY(1.08)" },
        },
      },
    },
  },
  plugins: [],
};
