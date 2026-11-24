import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { authApi } from "@/lib/api/auth.api";
import type {
  AuthUser as BackendUser,
  LoginRequest,
  RegisterRequest,
} from "@/types/auth.types";

// Legacy mock profile shape — kept as-is (not the real backend's User)
// because the dashboard settings pages (PersonalInfoTab, useUpdateProfile,
// the /api/user/* mock routes) still read/write this exact shape against
// their own mock endpoints. Those are a separate, not-yet-integrated
// feature area (this project only integrates auth + the booking flow),
// so this type stays untouched and decoupled from the real `user` field
// below to avoid breaking them.
export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  verified: boolean;
  dateOfBirth?: string;
  gender?: string;
}

export interface LoginCredentials {
  emailOrPhone: string;
  password: string;
}

interface AuthData {
  user: BackendUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasHydrated: boolean;
}

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
  // Runs once after the persisted store rehydrates on app load: if a
  // token exists, verifies it's still valid (GET /auth/me) so a stale/
  // expired session doesn't sit around looking "authenticated" until the
  // first real API call fails.
  initializeAuth: () => Promise<void>;
  setHasHydrated: (value: boolean) => void;
  setAccessToken: (token: string) => void;
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void;
  clearAuth: () => void;
}

export type AuthState = AuthData & AuthActions;

const initialData: AuthData = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  hasHydrated: false,
};

const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      ...initialData,

      login: async (credentials) => {
        set({ isLoading: true });
        try {
          const { user, tokens } = await authApi.login(credentials as LoginRequest);
          set({
            user,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            isAuthenticated: true,
          });
        } finally {
          set({ isLoading: false });
        }
      },

      register: async (data) => {
        set({ isLoading: true });
        try {
          const { user, tokens } = await authApi.register(data);
          set({
            user,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            isAuthenticated: true,
          });
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          await authApi.logout();
        } catch {
          // Already logging the client out regardless — a failed revoke
          // call server-side shouldn't trap the user in a stuck session.
        }
        get().clearAuth();
      },

      fetchUser: async () => {
        const { user } = await authApi.me();
        set({ user, isAuthenticated: true });
      },

      initializeAuth: async () => {
        if (!get().accessToken) return;
        try {
          await get().fetchUser();
        } catch {
          get().clearAuth();
        }
      },

      setHasHydrated: (value) => set({ hasHydrated: value }),

      setAccessToken: (token) => set({ accessToken: token }),

      setTokens: (tokens) =>
        set({ accessToken: tokens.accessToken, refreshToken: tokens.refreshToken }),

      clearAuth: () =>
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false }),
    }),
    {
      name: "cmc-auth-storage",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.localStorage : noopStorage
      ),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
        void state?.initializeAuth();
      },
    }
  )
);
