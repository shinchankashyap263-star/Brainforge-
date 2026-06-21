'use client';

import React from 'react';

interface StreakBadgeProps {
  streak: number;
  size?: 'sm' | 'md';
}

export default function StreakBadge({ streak, size = 'sm' }: StreakBadgeProps) {
  if (streak === 0) return null;

  const sizeClasses = size === 'sm'
    ? 'text-xs px-1.5 py-0.5'
    : 'text-sm px-3 py-1';

  return (
    <span className={`inline-flex items-center gap-1 ${sizeClasses} bg-forge-orange/20 text-forge-orange rounded-full font-semibold`}>
      <span className="flame-animate">🔥</span>
      <span>{streak}</span>
    </span>
  );
}
