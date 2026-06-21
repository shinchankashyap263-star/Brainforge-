'use client';

import React from 'react';
import { FluencyScore as FluencyScoreType } from '@/types';

interface FluencyScoreProps {
  score: FluencyScoreType;
}

function scoreColor(value: number): string {
  if (value >= 80) return 'text-forge-green';
  if (value >= 60) return 'text-forge-yellow';
  return 'text-forge-red';
}

function barColor(value: number): string {
  if (value >= 80) return 'bg-forge-green';
  if (value >= 60) return 'bg-forge-yellow';
  return 'bg-forge-red';
}

export default function FluencyScore({ score }: FluencyScoreProps) {
  const categories = [
    { label: 'Vocabulary', value: score.vocabulary },
    { label: 'Grammar', value: score.grammar },
    { label: 'Coherence', value: score.coherence },
    { label: 'Complexity', value: score.complexity },
  ];

  return (
    <div className="bg-dark-800 border border-white/5 rounded-xl p-3 animate-slide-up">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-dark-200 text-xs">Fluency Score</h4>
        <span className={`text-lg font-bold ${scoreColor(score.overall)}`}>{score.overall}</span>
      </div>
      <div className="space-y-2">
        {categories.map((category) => (
          <div key={category.label}>
            <div className="flex justify-between text-[10px] text-dark-400 mb-0.5">
              <span>{category.label}</span>
              <span>{category.value}</span>
            </div>
            <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${barColor(category.value)} rounded-full progress-fill`}
                style={{ width: `${category.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-dark-300 leading-relaxed">{score.feedback}</p>
    </div>
  );
}
