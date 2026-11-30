import React from 'react';
import useProfile from '../hooks/useProfile';
import ProfileCard from '../components/ProfileCard';
import ProfileForm from '../components/ProfileForm';
import AccountInformation from '../components/AccountInformation';
import ProfileSkeleton from '../components/ProfileSkeleton';
import AccountNavigation from '@/components/common/AccountNavigation';

export function ProfilePage() {
  const { profile, isLoading, updateProfile, isUpdating } = useProfile();

  if (isLoading || !profile) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-black text-white">Customer Profile</h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage your personal details and account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1">
          <AccountNavigation currentPath="/profile" />
        </div>

        {/* Profile Content */}
        <div className="lg:col-span-3 space-y-6">
          <ProfileCard profile={profile} />
          <ProfileForm
            profile={profile}
            onSave={(data) => updateProfile(data)}
            isSubmitting={isUpdating}
          />
          <AccountInformation />
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
