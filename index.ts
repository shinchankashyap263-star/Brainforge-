export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  totalQuestionsAnswered: number;
  correctAnswers: number;
  messagesSent: number;
  iqScore: number | null;
  iqHistory: IQResult[];
  achievements: Achievement[];
}

export interface IQResult {
  date: string;
  score: number;
  correct: number;
  total: number;
  timeTaken: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  grammarCorrections?: GrammarCorrection[];
  fluencyScore?: FluencyScore;
}

export interface GrammarCorrection {
  original: string;
  corrected: string;
  explanation: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'style';
  startIndex: number;
  endIndex: number;
}

export interface FluencyScore {
  overall: number;
  vocabulary: number;
  grammar: number;
  coherence: number;
  complexity: number;
  feedback: string;
}

export interface IQQuestion {
  id: number;
  type: 'pattern' | 'sequence' | 'logic' | 'spatial' | 'verbal' | 'math';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  image?: string;
}

export interface XPEvent {
  amount: number;
  reason: string;
  timestamp: Date;
  icon: string;
}

export type Page = 'home' | 'coach' | 'iq' | 'profile';
