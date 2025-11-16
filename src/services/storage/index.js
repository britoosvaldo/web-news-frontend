export const USERS_KEY = "nx_users";
export const SESSION_KEY = "nx_session";
export const SAVED_KEY = "nx_saved";

export const getSavedKey = (email) => `${SAVED_KEY}:${email || "guest"}`;

const isBrowser = typeof window !== "undefined";

function safeParse(raw, defaultValue) {
  try {
    if (raw == null) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

export const storage = {
  read(key, defaultValue) {
    if (!isBrowser) return defaultValue;
    const raw = window.localStorage.getItem(key);
    return safeParse(raw, defaultValue);
  },

  write(key, value) {
    if (!isBrowser) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },

  remove(key) {
    if (!isBrowser) return;
    try {
      window.localStorage.removeItem(key);
    } catch {}
  },
};
