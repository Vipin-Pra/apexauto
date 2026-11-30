import { create } from 'zustand';
import { UserProfile, UserRole } from '../types/auth';

interface AuthState {
  user: UserProfile | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  setUser: (user: UserProfile | null) => void;
  setTokens: (accessToken: string | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setInitializing: (isInitializing: boolean) => void;
  clearAuthentication: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isInitializing: true,

  setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
  setTokens: (accessToken) => set({ accessToken }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setInitializing: (isInitializing) => set({ isInitializing }),

  clearAuthentication: () => {
    // Clear in-memory tokens and state
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isInitializing: false,
    });
    // Remove tab-scoped session token
    sessionStorage.removeItem('refreshToken');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
}));

/**
 * Helper to obtain access token in non-hook environments (e.g. Axios interceptors)
 */
export const getAccessToken = (): string | null => {
  return useAuthStore.getState().accessToken;
};

export const hasRole = (requiredRole: UserRole): boolean => {
  const user = useAuthStore.getState().user;
  return user?.role === requiredRole;
};
