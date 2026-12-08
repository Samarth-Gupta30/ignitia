
import type { Registration } from "../types";

const STORAGE_KEY = "ignitia_registrations";

export const getRegistrations = (): Registration[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) as Registration[] : [];
  } catch {
    return [];
  }
};

export const saveRegistration = (
  registration: Registration
): void => {
  const registrations = getRegistrations();

  registrations.unshift(registration);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(registrations)
  );
};

export const getRegistrationById = (
  id: string
): Registration | undefined => {
  return getRegistrations().find(
    (registration) => registration.id === id
  );
};
