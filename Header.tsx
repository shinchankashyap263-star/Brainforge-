'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import XPBar from './XPBar';
import StreakBadge from './StreakBadge';

export default function Header() {
  const { stats, xpAnimation } = useApp();

  return (
    <header className="sticky top-0 z-40 glass safe-top">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-lg font-bold shadow-lg">
              BF
            </div>
            {xpAnimation !== null && (
              <div className="absolute -top-2 -right-2 bg-forge-green text-white text-xs font-bold px-1.5 py-0.5 rounded-full animate-bounce-in">
                +{xpAnimation}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">Level {stats.level}</span>
              <StreakBadge streak={stats.streak} />
            </div>
            <XPBar currentXP={stats.xp} level={stats.level} />
          </div>
        </div>
      </div>
    </header>
  );
}
