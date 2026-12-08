
import type { AuthSession, User } from "../types";
import { apiFetch } from "./api";

const SESSION_KEY = "ignitia_session";

interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}

function saveSession(data: AuthResponse): AuthSession {
  if (!data.token || !data.user) {
    throw new Error("Invalid authentication response from server.");
  }

  const session: AuthSession = {
    token: data.token,
    user: data.user,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  return session;
}

export const getSession = (): AuthSession | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const session = JSON.parse(raw) as AuthSession;

    if (!session.token || !session.user) return null;

    return session;
  } catch {
    return null;
  }
};

export const getCurrentUser = (): User | null => {
  return getSession()?.user ?? null;
};

export const registerUser = async (payload: {
  name: string;
  email: string;
  course: string;
  password: string;
}): Promise<AuthSession> => {
  const response = await apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      course: payload.course.trim(),
      password: payload.password,
    }),
  });

  return saveSession(response);
};

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthSession> => {
  const response = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
    }),
  });

  return saveSession(response);
};

export const logoutUser = (): void => {
  localStorage.removeItem(SESSION_KEY);
};
