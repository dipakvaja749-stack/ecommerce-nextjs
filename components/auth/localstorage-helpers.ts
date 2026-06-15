"use client";

import { User } from "./auth-types";

const TOKEN_KEY = "aurum_token";
const USER_KEY = "aurum_user";

/**
 * Safely get token from localStorage (handles SSR)
 */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

/**
 * Safely get user from localStorage (handles SSR)
 */
export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

/**
 * Save auth data to localStorage
 */
export function saveAuth(token: string, user: User): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // Storage might be full or disabled
  }
}

/**
 * Remove auth data from localStorage
 */
export function clearAuth(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    // Ignore errors
  }
}