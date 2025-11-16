import { storage, USERS_KEY } from "../services/storage";

export async function registerUser({ name, email, password }) {
  const users = storage.read(USERS_KEY, []);

  if (users.some((u) => u.email === email)) {
    return { ok: false, error: "EMAIL_EXISTS" };
  }

  const nextUsers = [...users, { name, email, password }];
  storage.write(USERS_KEY, nextUsers);

  return { ok: true };
}

export async function loginUser({ email, password }) {
  const users = storage.read(USERS_KEY, []);

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return { ok: false, error: "INVALID_CREDENTIALS" };
  }

  return {
    ok: true,
    user: { name: user.name, email: user.email },
  };
}
