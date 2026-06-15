"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { User, AuthState } from "./auth-types";
import {
  getToken,
  getStoredUser,
  saveAuth,
  clearAuth,
} from "./localstorage-helpers";

/* ------------------------------------------------------------------ */
// Types
/* ------------------------------------------------------------------ */

interface AuthContextValue extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
}

/* ------------------------------------------------------------------ */
// Context
/* ------------------------------------------------------------------ */

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/* ------------------------------------------------------------------ */
// Provider
/* ------------------------------------------------------------------ */

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  // SSR-safe initial state
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true); // true until hydration check

  /**
   * Hydration: read from localStorage on mount (client-side only).
   * This prevents SSR / hydration mismatch errors.
   */
  useEffect(() => {
    const token = getToken();
    const storedUser = getStoredUser();

    if (token && storedUser) {
      setUser(storedUser);
      setIsLoggedIn(true);
    }

    setLoading(false);
  }, []);

  /**
   * Login handler
   * - Saves to localStorage
   * - Updates React state (triggers instant re-render)
   * - Optional: redirect after login
   */
  const login = useCallback(
    (token: string, user: User) => {
      saveAuth(token, user);
      setUser(user);
      setIsLoggedIn(true);
    },
    []
  );

  /**
   * Logout handler
   * - Clears localStorage
   * - Clears React state (triggers instant re-render)
   * - Redirects to /login
   */
  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    setIsLoggedIn(false);
    router.push("/login");
  }, [router]);

  /**
   * Memoized context value to prevent unnecessary re-renders
   */
  const value = useMemo(
    () => ({
      user,
      isLoggedIn,
      loading,
      login,
      logout,
    }),
    [user, isLoggedIn, loading, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
// Hook
/* ------------------------------------------------------------------ */

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}