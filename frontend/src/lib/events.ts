
import { apiFetch } from "./api";
import type { FestEvent } from "../types";

interface EventRow {
  id: string;
  title: string;
  category: FestEvent["category"];
  description: string;
  date: string;
  time: string;
  venue: string;
  fee: number | string;
  team_size: string;
  image: string;
  highlights: string[];
}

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
    image: row.image,
    highlights: row.highlights ?? [],
  };
}

export async function fetchEvents(): Promise<FestEvent[]> {
  const rows = await apiFetch<EventRow[]>("/events");
  return rows.map(mapEvent);
}

export async function fetchEventById(
  id: string
): Promise<FestEvent> {
  const row = await apiFetch<EventRow>(
    `/events/${encodeURIComponent(id)}`
  );

  return mapEvent(row);
}
