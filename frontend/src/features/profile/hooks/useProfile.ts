import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import profileService from '../services/profileService';
import { UpdateProfileRequest } from '../types/profile';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { getErrorMessage } from '@/services/api';

export const PROFILE_QUERY_KEY = ['customer-profile'];

export function useProfile() {
  const queryClient = useQueryClient();
  const { user, setUser, isAuthenticated } = useAuthStore();

  const {
    data: profile,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: profileService.getProfile,
    enabled: isAuthenticated,
    initialData: user ?? undefined,
  });

  const updateMutation = useMutation({
    mutationFn: async (data: UpdateProfileRequest) => {
      return profileService.updateProfile(data);
    },
    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(PROFILE_QUERY_KEY, updatedProfile);
      setUser(updatedProfile);
      toast.success('Profile details updated successfully');
    },
    onError: (err) => {
      toast.error(getErrorMessage(err));
    },
  });

  return {
    profile: profile || user,
    isLoading,
    isError,
    error,
    refetchProfile: refetch,
    updateProfile: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
  };
}

export default useProfile;
