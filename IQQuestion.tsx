'use client';

import React from 'react';
import { IQQuestion as IQQuestionType } from '@/types';

interface IQQuestionProps {
  question: IQQuestionType;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  showResult: boolean;
}

export default function IQQuestion({ question, selectedIndex, onSelect, showResult }: IQQuestionProps) {
  const difficultyStyles = {
    easy: 'bg-forge-green/20 text-forge-green',
    medium: 'bg-forge-yellow/20 text-forge-yellow',
    hard: 'bg-forge-red/20 text-forge-red',
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-dark-400 uppercase tracking-wide">{question.type}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyStyles[question.difficulty]}`}>
          {question.difficulty}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-white mb-4">{question.question}</h3>
      <div className="space-y-2">
        {question.options.map((option, index) => {
          let buttonClass = 'w-full text-left px-4 py-3 rounded-xl border text-sm transition-all duration-200 ';

          if (!showResult) {
            buttonClass += selectedIndex === index
              ? 'bg-accent/20 border-accent text-white'
              : 'bg-dark-800 border-white/5 text-dark-200 hover:bg-dark-700';
          } else {
            if (index === question.correctIndex) {
              buttonClass += 'bg-forge-green/20 border-forge-green text-forge-green';
            } else if (index === selectedIndex) {
              buttonClass += 'bg-forge-red/20 border-forge-red text-forge-red';
            } else {
              buttonClass += 'bg-dark-800 border-white/5 text-dark-400';
            }
          }

          return (
            <button
              key={index}
              disabled={showResult}
              onClick={() => onSelect(index)}
              className={buttonClass}
            >
              {option}
            </button>
          );
        })}
      </div>
      {showResult && (
        <div className="mt-4 p-3 bg-dark-800 rounded-xl border border-white/5 text-sm text-dark-200 animate-fade-in">
          <strong className="text-white">Explanation:</strong> {question.explanation}
        </div>
      )}
    </div>
  );
}
