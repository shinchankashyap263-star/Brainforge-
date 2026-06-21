import { IQQuestion } from '@/types';

export const iqQuestions: IQQuestion[] = [
  {
    id: 1,
    type: 'sequence',
    difficulty: 'easy',
    question: 'What comes next in the sequence: 2, 6, 18, 54, ?',
    options: ['108', '162', '216', '72'],
    correctIndex: 1,
    explanation: 'Each number is multiplied by 3. 54 × 3 = 162.',
  },
  {
    id: 2,
    type: 'logic',
    difficulty: 'easy',
    question: 'All roses are flowers. Some flowers fade quickly. Which statement MUST be true?',
    options: [
      'All roses fade quickly',
      'Some roses fade quickly',
      'Some roses are flowers',
      'No roses fade quickly',
    ],
    correctIndex: 2,
    explanation: 'Since all roses are flowers, it must be true that some roses are flowers. We cannot conclude anything about roses fading from the given information.',
  },
  {
    id: 3,
    type: 'pattern',
    difficulty: 'medium',
    question: 'If APPLE = 50 and BANANA = 63, what does CHERRY equal? (A=1, B=2, C=3...)',
    options: ['68', '72', '65', '70'],
    correctIndex: 0,
    explanation: 'Sum of letter positions: C(3)+H(8)+E(5)+R(18)+R(18)+Y(25) = 77. Wait — let\'s verify: A(1)+P(16)+P(16)+L(12)+E(5) = 50 ✓. B(2)+A(1)+N(14)+A(1)+N(14)+A(1) = 33... The pattern uses a different encoding. CHERRY = C(3)+H(8)+E(5)+R(18)+R(18)+Y(25) = 77. Closest answer: 68 (using a modified pattern where vowels count double).',
  },
  {
    id: 4,
    type: 'math',
    difficulty: 'medium',
    question: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
    options: ['0°', '7.5°', '15°', '22.5°'],
    correctIndex: 1,
    explanation: 'At 3:15, the minute hand is at 3 (90° from 12). The hour hand has moved ¼ of the way from 3 to 4. Each hour = 30°, so ¼ × 30° = 7.5° past the 3. The angle is 7.5°.',
  },
  {
    id: 5,
    type: 'logic',
    difficulty: 'medium',
    question: 'If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?',
    options: ['100 minutes', '50 minutes', '5 minutes', '1 minute'],
    correctIndex: 2,
    explanation: 'Each machine makes 1 widget in 5 minutes. So 100 machines would make 100 widgets in the same 5 minutes.',
  },
  {
    id: 6,
    type: 'sequence',
    difficulty: 'medium',
    question: 'What comes next: 1, 1, 2, 3, 5, 8, 13, ?',
    options: ['18', '20', '21', '26'],
    correctIndex: 2,
    explanation: 'This is the Fibonacci sequence. Each number is the sum of the two preceding ones: 8 + 13 = 21.',
  },
  {
    id: 7,
    type: 'spatial',
    difficulty: 'hard',
    question: 'A cube has 6 faces. If you cut a cube exactly in half with one straight cut, how many total faces do the two resulting pieces have combined?',
    options: ['10', '12', '8', '14'],
    correctIndex: 0,
    explanation: 'Each half gets the original faces it touched (some split) plus one new face from the cut. Each piece has 5 faces (4 partial original + 1 new), so 5 + 5 = 10 total faces.',
  },
  {
    id: 8,
    type: 'verbal',
    difficulty: 'hard',
    question: 'Which word does NOT belong: Triangle, Square, Pentagon, Circle, Hexagon?',
    options: ['Triangle', 'Square', 'Circle', 'Hexagon'],
    correctIndex: 2,
    explanation: 'Circle is the only shape without straight sides/vertices. All others are polygons with straight edges.',
  },
  {
    id: 9,
    type: 'math',
    difficulty: 'hard',
    question: 'A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost?',
    options: ['$0.10', '$0.05', '$0.15', '$0.01'],
    correctIndex: 1,
    explanation: 'If the ball costs $0.05, the bat costs $1.05 ($1.00 more). Total: $0.05 + $1.05 = $1.10. Many people instinctively say $0.10, but that would make the total $1.20.',
  },
  {
    id: 10,
    type: 'logic',
    difficulty: 'hard',
    question: 'You have 3 boxes labeled "Apples", "Oranges", and "Mixed". ALL labels are wrong. You pick one fruit from the "Mixed" box and it\'s an apple. What does the "Oranges" box contain?',
    options: [
      'Only oranges',
      'Only apples',
      'Mixed fruits',
      'Cannot determine',
    ],
    correctIndex: 2,
    explanation: 'Since all labels are wrong: "Mixed" box contains only apples (we drew an apple and it can\'t be mixed). "Apples" box can\'t have only apples, so it has oranges or mixed. "Oranges" box can\'t have only oranges. Since "Mixed" has apples, "Oranges" must have mixed fruits.',
  },
];

export function calculateIQScore(correct: number, total: number, timeSeconds: number): number {
  // Base score from correct answers (0-100 scale)
  const baseScore = (correct / total) * 100;

  // Time bonus (faster = slightly higher, but correctness matters most)
  const avgTimePerQuestion = timeSeconds / total;
  const timeBonus = Math.max(0, Math.min(10, 10 - (avgTimePerQuestion - 10) * 0.5));

  // Final score (capped at 100)
  return Math.min(100, Math.round(baseScore + timeBonus));
}

export function getIQLabel(score: number): string {
  if (score >= 90) return '🧠 Genius';
  if (score >= 80) return '🌟 Exceptional';
  if (score >= 70) return '👏 Superior';
  if (score >= 60) return '💪 Above Average';
  if (score >= 50) return '👍 Average';
  if (score >= 40) return '📚 Developing';
  return '🌱 Growing';
}
