const USERS_KEY = "nx_users";
const SESSION_KEY = "nx_session";

function read(key, def) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? def;
  } catch {
    return def;
  }
}
function write(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

export async function register({ name, email, password }) {
  const users = read(USERS_KEY, []);
  const exists = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (exists) throw new Error("E-mail já cadastrado.");

  const user = {
    id: crypto.randomUUID?.() || String(Date.now()),
    name,
    email,
    password,
  };
  write(USERS_KEY, [...users, user]);

  const session = {
    token: "mock-" + Date.now(),
    user: { name: user.name, email: user.email },
  };
  write(SESSION_KEY, session);
  return session;
}

export async function login({ email, password }) {
  const users = read(USERS_KEY, []);
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) throw new Error("Credenciais inválidas.");

  const session = {
    token: "mock-" + Date.now(),
    user: { name: user.name, email: user.email },
  };
  write(SESSION_KEY, session);
  return session;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession() {
  return read(SESSION_KEY, null);
}
