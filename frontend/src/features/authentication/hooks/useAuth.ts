import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import authService, { parseJwtPayload } from '../services/authService';
import { LoginRequest, RegisterRequest, UserProfile } from '../types/auth';
import { queryClient } from '@/app/providers';
import { getErrorMessage } from '@/services/api';

export function useAuth() {
  const navigate = useNavigate();
  const {
    user,
    accessToken,
    isAuthenticated,
    isInitializing,
    setUser,
    setTokens,
    setInitializing,
    clearAuthentication,
  } = useAuthStore();

  const initializeSession = async () => {
    const refreshToken = sessionStorage.getItem('refreshToken');
    if (!refreshToken) {
      setInitializing(false);
      return;
    }

    try {
      const tokenData = await authService.refresh({ refreshToken });
      setTokens(tokenData.accessToken);
      if (tokenData.refreshToken) {
        sessionStorage.setItem('refreshToken', tokenData.refreshToken);
      }

      // Fetch user profile
      try {
        const profile = await authService.getProfile();
        setUser(profile);
      } catch {
        // Fallback to parsing JWT payload if profile endpoint has temporary issue
        const payload = parseJwtPayload(tokenData.accessToken);
        if (payload) {
          const fallbackProfile: UserProfile = {
            id: payload.userId,
            fullName: payload.sub.split('@')[0],
            email: payload.sub,
            role: payload.role.replace('ROLE_', '') as 'CUSTOMER' | 'ADMIN',
          };
          setUser(fallbackProfile);
        }
      }
    } catch {
      clearAuthentication();
    } finally {
      setInitializing(false);
    }
  };

  useEffect(() => {
    if (isInitializing) {
      initializeSession();
    }
  }, []);

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      const tokenData = await authService.login(credentials);
      setTokens(tokenData.accessToken);
      sessionStorage.setItem('refreshToken', tokenData.refreshToken);

      try {
        const profile = await authService.getProfile();
        setUser(profile);
        return profile;
      } catch {
        const payload = parseJwtPayload(tokenData.accessToken);
        const fallbackProfile: UserProfile = {
          id: payload?.userId || 0,
          fullName: payload?.sub.split('@')[0] || credentials.email.split('@')[0],
          email: credentials.email,
          role: (payload?.role.replace('ROLE_', '') as 'CUSTOMER' | 'ADMIN') || 'CUSTOMER',
        };
        setUser(fallbackProfile);
        return fallbackProfile;
      }
    },
    onSuccess: (profile) => {
      toast.success(`Welcome back, ${profile.fullName}!`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const tokenData = await authService.register(data);
      setTokens(tokenData.accessToken);
      sessionStorage.setItem('refreshToken', tokenData.refreshToken);

      try {
        const profile = await authService.getProfile();
        setUser(profile);
        return profile;
      } catch {
        const payload = parseJwtPayload(tokenData.accessToken);
        const fallbackProfile: UserProfile = {
          id: payload?.userId || 0,
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          role: (payload?.role.replace('ROLE_', '') as 'CUSTOMER' | 'ADMIN') || 'CUSTOMER',
        };
        setUser(fallbackProfile);
        return fallbackProfile;
      }
    },
    onSuccess: (profile) => {
      toast.success(`Account created successfully! Welcome, ${profile.fullName}.`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // Continue client cleanup even if logout API returns error (e.g. token expired)
    } finally {
      clearAuthentication();
      queryClient.clear();
      toast.info('You have been logged out.');
      navigate('/login');
    }
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    isInitializing,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error,
    logout,
  };
}

export default useAuth;
