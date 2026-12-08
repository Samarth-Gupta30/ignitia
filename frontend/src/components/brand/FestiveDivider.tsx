export default function FestiveDivider({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-4 my-6 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 max-w-[160px] bg-gradient-to-r from-transparent via-ignitia-magenta/60 to-ignitia-gold" />
      <svg
        viewBox="0 0 40 40"
        className="w-7 h-7 text-ignitia-gold drop-shadow-[0_0_10px_rgba(231,184,63,0.65)] animate-spinSlow"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d="M20 3 C22 10 22 14 20 18 C18 14 18 10 20 3 Z"
            fill={i % 2 === 0 ? "#FFE08A" : "#EF5B24"}
            transform={`rotate(${i * 45} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="3" fill="#FFF8D6" />
      </svg>
      <div className="h-px flex-1 max-w-[160px] bg-gradient-to-l from-transparent via-ignitia-teal/60 to-ignitia-gold" />
    </div>
  );
}
