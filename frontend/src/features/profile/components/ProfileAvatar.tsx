import React from 'react';

interface ProfileAvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProfileAvatar({ name, size = 'md', className = '' }: ProfileAvatarProps) {
  const initial = name ? name.trim().charAt(0).toUpperCase() : 'U';

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-14 h-14 text-lg',
    lg: 'w-20 h-20 text-2xl',
  };

  return (
    <div
      className={`rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-black flex items-center justify-center select-none shadow-inner ${sizeClasses[size]} ${className}`}
    >
      {initial}
    </div>
  );
}

export default ProfileAvatar;
