'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const challenges = [
  'Write 3 sentences about your day using past tense.',
  'Describe your favorite hobby using at least 5 descriptive adjectives.',
  'Write about your goals for next week using "going to" and "will".',
  'Explain how to make your favorite meal using sequence words (first, then, finally).',
  'Compare two movies or books using "although", "however", and "because".',
  'Write a short paragraph about technology and its impact on daily life.',
];

export default function DailyChallenge() {
  const [challenge, setChallenge] = useState<string>('');

  useEffect(() => {
    setChallenge(challenges[new Date().getDate() % challenges.length]);
  }, []);

  if (!challenge) return null;

  return (
    <div className="card glow-accent">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">🔥</span>
        <h2 className="font-semibold text-white">Daily Challenge</h2>
      </div>
      <p className="text-sm text-dark-300 mb-3">{challenge}</p>
      <Link href="/coach" className="btn-primary inline-block text-center w-full">
        Start Challenge
      </Link>
    </div>
  );
}
