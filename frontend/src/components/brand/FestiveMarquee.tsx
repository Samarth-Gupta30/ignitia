const ITEMS = [
  "IGNITIA 2026",
  "GARAM MASALA CULTURAL NIGHT",
  "TECHNICAL ARENA",
  "ESPORTS SHOWDOWN",
  "INNOVATION WORKSHOPS",
  "18–19 DECEMBER",
  "PSIT KANPUR",
  "FLASHING GOLD EDITION",
];

export default function FestiveMarquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div className="relative w-full overflow-hidden border-y border-ignitia-gold/30 bg-gradient-to-r from-ignitia-magenta/15 via-ignitia-dark/90 to-ignitia-teal/15 py-3 select-none">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-serifDisplay text-xs md:text-sm tracking-[0.28em] gold-text-crisp font-bold">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="text-ignitia-gold animate-twinkle text-sm"
            >
              ✺
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
