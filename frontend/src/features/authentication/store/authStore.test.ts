import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore, getAccessToken, hasRole } from './authStore';

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.getState().clearAuthentication();
  });

  it('initializes with unauthenticated default state', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });

  it('updates user and tokens correctly on login', () => {
    useAuthStore.getState().setUser({
      id: 10,
      fullName: 'Master Tech',
      email: 'tech@example.com',
      role: 'CUSTOMER',
    });
    useAuthStore.getState().setTokens('mock-jwt-token');

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(getAccessToken()).toBe('mock-jwt-token');
    expect(hasRole('CUSTOMER')).toBe(true);
    expect(hasRole('ADMIN')).toBe(false);
  });

  it('clears authentication tokens and state on logout', () => {
    useAuthStore.getState().setUser({
      id: 10,
      fullName: 'Master Tech',
      email: 'tech@example.com',
      role: 'CUSTOMER',
    });
    useAuthStore.getState().setTokens('mock-jwt-token');

    useAuthStore.getState().clearAuthentication();

    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().user).toBeNull();
    expect(getAccessToken()).toBeNull();
  });
});
