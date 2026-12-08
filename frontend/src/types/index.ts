
export type EventCategory =
  | "technical"
  | "cultural"
  | "gaming"
  | "workshop"
  | "competition";

export interface FestEvent {
  id: string;
  title: string;
  category: EventCategory;
  description: string;
  date: string;
  time: string;
  venue: string;
  fee: number;
  teamSize: string;
  image: string;
  highlights: string[];
}

export type PaymentStatus = "success" | "failed";

export interface Registration {
  id: string;
  eventId: string;
  eventTitle: string;
  participantName: string;
  email: string;
  course: string;
  fee: number;
  paymentStatus: PaymentStatus;
  createdAt: string;
  ticketCode: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  course: string;
}

export interface AuthSession {
  user: User;
  token: string;
}
