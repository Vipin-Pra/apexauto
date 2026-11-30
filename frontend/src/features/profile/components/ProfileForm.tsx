import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Phone, Save, Loader2, X } from 'lucide-react';
import { profileSchema, ProfileFormData } from '../schemas/profileSchema';
import { UserProfile } from '../types/profile';

interface ProfileFormProps {
  profile: UserProfile;
  onSave: (data: ProfileFormData) => Promise<unknown>;
  isSubmitting: boolean;
  onCancel?: () => void;
}

export function ProfileForm({ profile, onSave, isSubmitting, onCancel }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: profile.fullName || '',
      phone: profile.phone || '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    await onSave(data);
    reset(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-automotive p-6 space-y-6">
      <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-white">Edit Profile Details</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Update your personal contact information for future order delivery updates.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Full Name"
              {...register('fullName')}
              className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
                errors.fullName
                  ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                  : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="text-[11px] text-red-400 font-medium">{errors.fullName.message}</p>
          )}
        </div>

        {/* Contact Phone */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Contact Phone Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="+1 (555) 234-5678"
              {...register('phone')}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Immutable Email Note */}
      <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg text-xs text-slate-400">
        <span className="font-semibold text-slate-300">Email Address: </span>
        <span className="font-mono text-slate-200">{profile.email}</span>
        <p className="text-[11px] text-slate-500 mt-1">
          Account email is tied to your primary security login credentials and cannot be modified directly.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting || !isDirty}
          className="btn-primary py-2 px-5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Saving Changes...</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </>
          )}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary py-2 px-4 text-xs font-semibold flex items-center gap-1.5"
          >
            <X className="w-3.5 h-3.5" />
            <span>Cancel</span>
          </button>
        )}
      </div>
    </form>
  );
}

export default ProfileForm;
