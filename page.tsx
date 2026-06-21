'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import DailyChallenge from '@/components/DailyChallenge';
import { calculateLevel } from '@/lib/xpSystem';

export default function HomePage() {
  const { stats } = useApp();
  const { currentLevelXP, neededXP } = calculateLevel(stats.xp);
  const accuracy = stats.totalQuestionsAnswered > 0
    ? Math.round((stats.correctAnswers / stats.totalQuestionsAnswered) * 100)
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <section className="card">
        <h1 className="text-2xl font-bold text-white mb-1">Welcome back! 🧠</h1>
        <p className="text-dark-400 text-sm">Ready to forge your brain today?</p>
        <div className="mt-3 h-1.5 bg-dark-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full progress-fill"
            style={{ width: `${(currentLevelXP / neededXP) * 100}%` }}
          />
        </div>
        <p className="text-[10px] text-dark-400 mt-1">{currentLevelXP} / {neededXP} XP to next level</p>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="card text-center">
          <div className="text-3xl font-bold text-accent-light">{stats.level}</div>
          <div className="text-xs text-dark-400 uppercase tracking-wide mt-1">Level</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-forge-orange">{stats.streak}</div>
          <div className="text-xs text-dark-400 uppercase tracking-wide mt-1">Day Streak</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-forge-green">{stats.iqScore ?? '—'}</div>
          <div className="text-xs text-dark-400 uppercase tracking-wide mt-1">Latest IQ</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-forge-cyan">{stats.messagesSent}</div>
          <div className="text-xs text-dark-400 uppercase tracking-wide mt-1">Messages</div>
        </div>
      </section>

      <DailyChallenge />

      <section className="grid grid-cols-1 gap-3">
        <Link href="/coach" className="card group flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white group-hover:text-accent-light transition-colors">AI Coach</h3>
            <p className="text-sm text-dark-400">Practice grammar & fluency</p>
          </div>
          <span className="text-2xl">💬</span>
        </Link>
        <Link href="/iq" className="card group flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white group-hover:text-accent-light transition-colors">IQ Lab</h3>
            <p className="text-sm text-dark-400">Challenge your mind</p>
          </div>
          <span className="text-2xl">🧠</span>
        </Link>
      </section>

      {stats.totalQuestionsAnswered > 0 && (
        <section className="card">
          <h3 className="font-semibold text-white mb-2">Quick Stats</h3>
          <div className="flex items-center justify-between text-sm">
            <span className="text-dark-400">IQ Accuracy</span>
            <span className="text-white font-medium">{accuracy}%</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-dark-400">Total XP</span>
            <span className="text-white font-medium">{stats.xp}</span>
          </div>
        </section>
      )}
    </div>
  );
}
