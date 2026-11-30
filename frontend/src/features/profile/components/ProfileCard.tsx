import React from 'react';
import { Mail, Phone, ShieldCheck, Calendar, UserCheck } from 'lucide-react';
import { UserProfile } from '../types/profile';
import ProfileAvatar from './ProfileAvatar';

interface ProfileCardProps {
  profile: UserProfile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="card-automotive p-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
        <ProfileAvatar name={profile.fullName} size="lg" />
        <div className="space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="text-xl font-black text-white">{profile.fullName}</h2>
            <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">
              {profile.role}
            </span>
          </div>
          <p className="text-xs text-slate-400">{profile.email}</p>
          <div className="flex items-center justify-center sm:justify-start gap-1 text-[11px] text-emerald-400 pt-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Customer Account</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs">
        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800/80">
          <Mail className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-bold text-slate-500">Email Address</div>
            <div className="text-slate-200 truncate">{profile.email}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800/80">
          <Phone className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-bold text-slate-500">Contact Phone</div>
            <div className="text-slate-200">{profile.phone || 'Not specified'}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800/80">
          <UserCheck className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-bold text-slate-500">Account Role</div>
            <div className="text-slate-200 font-mono">{profile.role}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800/80">
          <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-bold text-slate-500">Customer ID</div>
            <div className="text-slate-200 font-mono">#{profile.id}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
