import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { SESSION_KEY } from "../services/storage";
import { registerUser, loginUser } from "../utils/auth";

export function useAuth() {
  const [session, setSession, clearSession] = useLocalStorage(
    SESSION_KEY,
    null
  );

  const isLoggedIn = useMemo(() => !!session, [session]);

  async function register(data) {
    const result = await registerUser(data);
    return result;
  }

  async function login(data) {
    const result = await loginUser(data);
    if (!result.ok) return result;

    setSession(result.user);
    return result;
  }

  function logout() {
    clearSession();
  }

  return {
    session,
    isLoggedIn,
    register,
    login,
    logout,
  };
}
