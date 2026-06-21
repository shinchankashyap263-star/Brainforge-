'use client';

import React from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import Header from './Header';
import BottomNav from './BottomNav';
import Confetti from './Confetti';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <LayoutContent>{children}</LayoutContent>
    </AppProvider>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { showLevelUp, showAchievement, stats } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)]">
      <Header />
      <main className="flex-1 px-4 pt-4 pb-28 max-w-lg mx-auto w-full">
        {children}
      </main>
      <BottomNav />

      <Confetti active={showLevelUp || !!showAchievement} />

      {showLevelUp && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-dark-800 border border-accent/30 rounded-2xl p-6 text-center glow-accent animate-bounce-in mx-4">
            <div className="text-5xl mb-3">🎉</div>
            <h2 className="text-2xl font-bold text-white mb-1">Level Up!</h2>
            <p className="text-accent-light font-medium mb-1">You reached Level {stats.level}</p>
            <p className="text-sm text-dark-400">Keep forging your brain! 🧠</p>
          </div>
        </div>
      )}

      {showAchievement && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-dark-800 border border-forge-yellow/30 rounded-xl px-4 py-3 shadow-xl animate-bounce-in">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-xs text-dark-400">Achievement Unlocked</div>
              <div className="text-sm font-semibold text-white">{showAchievement}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
