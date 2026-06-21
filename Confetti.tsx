'use client';

import React, { useEffect, useState } from 'react';

interface ConfettiProps {
  active: boolean;
}

interface Piece {
  id: number;
  left: string;
  delay: string;
  color: string;
}

const colors = [
  'bg-forge-orange',
  'bg-forge-cyan',
  'bg-forge-green',
  'bg-forge-yellow',
  'bg-accent-light',
];

export default function Confetti({ active }: ConfettiProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!active) {
      setPieces([]);
      return;
    }
    const generated = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 0.8}s`,
      color: colors[i % colors.length],
    }));
    setPieces(generated);
  }, [active]);

  if (!active || pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={`absolute top-0 w-2.5 h-2.5 ${piece.color} rounded-sm animate-confetti-fall`}
          style={{ left: piece.left, animationDelay: piece.delay }}
        />
      ))}
    </div>
  );
}
