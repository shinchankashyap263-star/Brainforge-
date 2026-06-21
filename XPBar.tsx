'use client';

import React from 'react';
import { xpForLevel } from '@/lib/xpSystem';

interface XPBarProps {
  currentXP: number;
  level: number;
  size?: 'sm' | 'md';
}

export default function XPBar({ currentXP, level, size = 'sm' }: XPBarProps) {
  // Calculate XP within current level
  let levelXP = currentXP;
  for (let i = 1; i < level; i++) {
    levelXP -= xpForLevel(i);
  }
  const needed = xpForLevel(level);
  const percentage = Math.min(100, (levelXP / needed) * 100);

  const heightClass = size === 'sm' ? 'h-1.5' : 'h-3';

  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 ${heightClass} bg-dark-700 rounded-full overflow-hidden`}>
        <div
          className={`${heightClass} bg-gradient-to-r from-accent to-accent-light rounded-full progress-fill`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {size === 'md' && (
        <span className="text-xs text-dark-400 font-mono whitespace-nowrap">
          {levelXP}/{needed} XP
        </span>
      )}
    </div>
  );
}
