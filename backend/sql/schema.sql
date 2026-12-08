CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  course TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  venue TEXT NOT NULL,
  fee INTEGER NOT NULL,
  team_size TEXT NOT NULL,
  image TEXT NOT NULL DEFAULT '',
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  event_title TEXT NOT NULL,
  participant_name TEXT NOT NULL,
  email TEXT NOT NULL,
  course TEXT NOT NULL,
  fee INTEGER NOT NULL,
  payment_status TEXT NOT NULL CHECK (payment_status IN ('success', 'failed')),
  ticket_code TEXT UNIQUE ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO events (id, title, category, description, date, time, venue, fee, team_size, image, highlights)
VALUES
  ('code-arena', 'Code Arena', 'technical', 'A competitive programming challenge where participants solve algorithmic problems under time constraints.', '18 December 2026', '10:00 AM', 'Computer Science Block', 100, 'Individual', '', '["Competitive coding", "Multiple difficulty levels", "Exciting prizes"]'),
  ('web-wars', 'Web Wars', 'technical', 'Build creative and responsive websites while competing against other developers.', '18 December 2026', '12:00 PM', 'Innovation Lab', 150, '1-2 members', '', '["Frontend development", "Creative design", "Live evaluation"]'),
  ('garam-masala', 'Garam Masala', 'cultural', 'Experience an energetic cultural night filled with music, performances and celebrations.', '19 December 2026', '7:00 PM', 'Main Auditorium', 200, 'Individual', '/images/garam-masala-1.jpg', '["Live performances", "Music and dance", "Celebrity performances"]'),
  ('battle-zone', 'Battle Zone', 'gaming', 'Compete with other gaming enthusiasts in an exciting gaming tournament.', '18 December 2026', '2:00 PM', 'Gaming Arena', 100, 'Individual', '', '["Competitive gaming", "Tournament format", "Exciting rewards"]'),
  ('ai-workshop', 'AI Workshop', 'workshop', 'Explore practical applications of artificial intelligence and modern development tools.', '19 December 2026', '11:00 AM', 'Seminar Hall', 250, 'Individual', '', '["Hands-on learning", "Practical demonstrations", "Expert guidance"]'),
  ('startup-pitch', 'Startup Pitch', 'competition', 'Present your startup idea and compete with innovative minds.', '19 December 2026', '3:00 PM', 'Conference Hall', 150, '2-4 members', '', '["Business ideas", "Pitch presentations", "Judges evaluation"]')
ON CONFLICT (id) DO NOTHING;