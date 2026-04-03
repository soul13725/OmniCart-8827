"use client";

import { create } from "zustand";

import { clearSession, getAccessToken, getRefreshToken, getStoredUser, persistSession } from "@/lib/token-storage";
import type { AuthTokens, AuthUser } from "@/types/auth";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  isHydrated: boolean;
  setSession: (payload: AuthTokens) => void;
  setUser: (user: AuthUser) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  isHydrated: false,
  setSession: (payload) => {
    persistSession(payload.access, payload.refresh, payload.user);
    set({
      accessToken: payload.access,
      refreshToken: payload.refresh,
      user: payload.user
    });
  },
  setUser: (user) => {
    const access = getAccessToken();
    const refresh = getRefreshToken();
    if (access && refresh) {
      persistSession(access, refresh, user);
    }
    set({ user });
  },
  logout: () => {
    clearSession();
    set({ accessToken: null, refreshToken: null, user: null });
  },
  hydrate: () =>
    set({
      accessToken: getAccessToken(),
      refreshToken: getRefreshToken(),
      user: getStoredUser(),
      isHydrated: true
    })
}));
