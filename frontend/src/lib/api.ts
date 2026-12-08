
const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

interface StoredSession {
  token?: string;
}

function getToken(): string | undefined {
  try {
    const raw = localStorage.getItem("ignitia_session");
    if (!raw) return undefined;

    return (JSON.parse(raw) as StoredSession).token;
  } catch {
    return undefined;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const responseText = await response.text();

  let body: unknown = null;

  if (responseText) {
    try {
      body = JSON.parse(responseText);
    } catch {
      body = responseText;
    }
  }

  if (!response.ok) {
    const errorBody =
      typeof body === "object" && body !== null
        ? (body as { message?: string; error?: string })
        : null;

    throw new Error(
      errorBody?.message ||
      errorBody?.error ||
      `Request failed (${response.status})`
    );
  }

  return body as T;
}
