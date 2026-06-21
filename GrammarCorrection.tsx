'use client';

import React from 'react';
import { GrammarCorrection as GrammarCorrectionType } from '@/types';

interface GrammarCorrectionProps {
  corrections: GrammarCorrectionType[];
}

const typeStyles: Record<GrammarCorrectionType['type'], string> = {
  grammar: 'bg-blue-500/20 text-blue-400',
  spelling: 'bg-forge-yellow/20 text-forge-yellow',
  punctuation: 'bg-forge-red/20 text-forge-red',
  style: 'bg-accent/20 text-accent-light',
};

export default function GrammarCorrection({ corrections }: GrammarCorrectionProps) {
  return (
    <div className="bg-dark-800 border border-white/5 rounded-xl p-3 text-xs animate-slide-up">
      <h4 className="font-semibold text-dark-200 mb-2">Corrections ({corrections.length})</h4>
      <div className="space-y-2">
        {corrections.map((correction, index) => (
          <div key={index} className="flex flex-col gap-1">
            <span className={`self-start px-1.5 py-0.5 rounded text-[10px] font-medium uppercase ${typeStyles[correction.type]}`}>
              {correction.type}
            </span>
            <div className="flex items-center gap-2 text-dark-200 flex-wrap">
              <span className="line-through text-dark-500">{correction.original}</span>
              <span>→</span>
              <span className="text-forge-green font-medium">{correction.corrected}</span>
            </div>
            <p className="text-dark-400 leading-relaxed">{correction.explanation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
