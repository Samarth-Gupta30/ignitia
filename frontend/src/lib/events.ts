
import { apiFetch } from "./api";
import type { EventCategory, FestEvent } from "../types";

// Structure returned by PostgreSQL through the backend API.
interface EventRow {
  id: string;
  title: string;
  category: EventCategory;
  description: string;
  date: string;
  time: string;
  venue: string;
  fee: number | string;
  team_size: string;
  image: string;
  highlights: string[];
}

// Convert database field names into frontend field names.
function mapEvent(row: EventRow): FestEvent {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description,
    date: row.date,
    time: row.time,
    venue: row.venue,
    fee: Number(row.fee),
    teamSize: row.team_size,
    image: row.image || "",
    highlights: Array.isArray(row.highlights)
      ? row.highlights
      : [],
  };
}

// Fetch all events from PostgreSQL.
export async function fetchEvents(): Promise<FestEvent[]> {
  const rows = await apiFetch<EventRow[]>("/events");

  return rows.map(mapEvent);
}

// Fetch one event using its ID.
export async function fetchEventById(
  id: string
): Promise<FestEvent> {
  const row = await apiFetch<EventRow>(
    `/events/${encodeURIComponent(id)}`
  );

  return mapEvent(row);
}
