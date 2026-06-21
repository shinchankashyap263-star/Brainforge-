'use client';

import React from 'react';
import { getIQLabel } from '@/lib/iqQuestions';

interface IQResultsProps {
  score: number;
  correct: number;
  total: number;
  timeTaken: number;
  onRetry: () => void;
}

export default function IQResults({ score, correct, total, timeTaken, onRetry }: IQResultsProps) {
  const label = getIQLabel(score);
  const emoji = label.split(' ')[0];
  const text = label.split(' ').slice(1).join(' ');
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  return (
    <div className="card text-center animate-bounce-in">
      <div className="text-5xl mb-2">{emoji}</div>
      <h2 className="text-3xl font-bold text-white mb-1">{score}</h2>
      <p className="text-accent-light font-medium mb-4">{text}</p>
      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="bg-dark-800 rounded-xl p-2">
          <div className="text-lg font-bold text-white">{correct}/{total}</div>
          <div className="text-[10px] text-dark-400">Correct</div>
        </div>
        <div className="bg-dark-800 rounded-xl p-2">
          <div className="text-lg font-bold text-white">{minutes}:{String(seconds).padStart(2, '0')}</div>
          <div className="text-[10px] text-dark-400">Time</div>
        </div>
        <div className="bg-dark-800 rounded-xl p-2">
          <div className="text-lg font-bold text-white">{Math.round((correct / total) * 100)}%</div>
          <div className="text-[10px] text-dark-400">Accuracy</div>
        </div>
      </div>
      <button onClick={onRetry} className="btn-primary w-full">
        Try Again
      </button>
    </div>
  );
}
