
import type { FestEvent } from "../types";

export const events: FestEvent[] = [
  {
    id: "code-arena",
    title: "Code Arena",
    category: "technical",
    description:
      "A competitive programming challenge where participants solve algorithmic problems under time constraints.",
    date: "18 December 2026",
    time: "10:00 AM",
    venue: "Computer Science Block",
    fee: 100,
    teamSize: "Individual",
    image: "",
    highlights: [
      "Competitive coding",
      "Multiple difficulty levels",
      "Exciting prizes",
    ],
  },
  {
    id: "web-wars",
    title: "Web Wars",
    category: "technical",
    description:
      "Build creative and responsive websites while competing against other developers.",
    date: "18 December 2026",
    time: "12:00 PM",
    venue: "Innovation Lab",
    fee: 150,
    teamSize: "1-2 members",
    image: "",
    highlights: [
      "Frontend development",
      "Creative design",
      "Live evaluation",
    ],
  },
  {
    id: "garam-masala",
    title: "Garam Masala",
    category: "cultural",
    description:
      "Experience an energetic cultural night filled with music, performances and celebrations.",
    date: "19 December 2026",
    time: "7:00 PM",
    venue: "Main Auditorium",
    fee: 200,
    teamSize: "Individual",
    image: "/images/garam-masala-1.jpg",
    highlights: [
      "Live performances",
      "Music and dance",
      "Celebrity performances",
    ],
  },
  {
    id: "battle-zone",
    title: "Battle Zone",
    category: "gaming",
    description:
      "Compete with other gaming enthusiasts in an exciting gaming tournament.",
    date: "18 December 2026",
    time: "2:00 PM",
    venue: "Gaming Arena",
    fee: 100,
    teamSize: "Individual",
    image: "",
    highlights: [
      "Competitive gaming",
      "Tournament format",
      "Exciting rewards",
    ],
  },
  {
    id: "ai-workshop",
    title: "AI Workshop",
    category: "workshop",
    description:
      "Explore practical applications of artificial intelligence and modern development tools.",
    date: "19 December 2026",
    time: "11:00 AM",
    venue: "Seminar Hall",
    fee: 250,
    teamSize: "Individual",
    image: "",
    highlights: [
      "Hands-on learning",
      "Practical demonstrations",
      "Expert guidance",
    ],
  },
  {
    id: "startup-pitch",
    title: "Startup Pitch",
    category: "competition",
    description:
      "Present your startup idea and compete with innovative minds.",
    date: "19 December 2026",
    time: "3:00 PM",
    venue: "Conference Hall",
    fee: 150,
    teamSize: "2-4 members",
    image: "",
    highlights: [
      "Business ideas",
      "Pitch presentations",
      "Judges evaluation",
    ],
  },
];

export const categories = [
  {
    id: "technical",
    title: "Technical Events",
    description: "Code, innovate and compete.",
    symbol: "⌘",
  },
  {
    id: "cultural",
    title: "Cultural Events",
    description: "Celebrate art and creativity.",
    symbol: "✺",
  },
  {
    id: "gaming",
    title: "Gaming Events",
    description: "Enter the gaming arena.",
    symbol: "♟",
  },
  {
    id: "workshop",
    title: "Workshops",
    description: "Learn something extraordinary.",
    symbol: "✧",
  },
  {
    id: "competition",
    title: "Competitions",
    description: "Show your skills.",
    symbol: "♛",
  },
] as const;
