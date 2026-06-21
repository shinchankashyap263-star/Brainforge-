import { UserStats, ChatMessage } from '@/types';

const STORAGE_KEY = 'brainforge_lite_data';
const CHAT_KEY = 'brainforge_chat_history';

export const defaultStats: UserStats = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: '',
  totalQuestionsAnswered: 0,
  correctAnswers: 0,
  messagesSent: 0,
  iqScore: null,
  iqHistory: [],
  achievements: [
    { id: 'first_message', title: 'First Words', description: 'Send your first message to the AI Coach', icon: '💬', unlocked: false },
    { id: 'first_iq', title: 'Brain Teaser', description: 'Complete your first IQ test', icon: '🧠', unlocked: false },
    { id: 'streak_3', title: 'On Fire', description: 'Maintain a 3-day streak', icon: '🔥', unlocked: false },
    { id: 'streak_7', title: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '⚡', unlocked: false },
    { id: 'level_5', title: 'Rising Star', description: 'Reach level 5', icon: '⭐', unlocked: false },
    { id: 'level_10', title: 'Brain Master', description: 'Reach level 10', icon: '👑', unlocked: false },
    { id: 'iq_80', title: 'Sharp Mind', description: 'Score 80+ on an IQ test', icon: '🎯', unlocked: false },
    { id: 'messages_50', title: 'Chatterbox', description: 'Send 50 messages', icon: '📝', unlocked: false },
    { id: 'perfect_iq', title: 'Perfect Score', description: 'Get 10/10 on an IQ test', icon: '💎', unlocked: false },
    { id: 'xp_1000', title: 'XP Hunter', description: 'Earn 1000 total XP', icon: '🏆', unlocked: false },
  ],
};

export function loadUserStats(): UserStats {
  if (typeof window === 'undefined') return { ...defaultStats };
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return { ...defaultStats };
    const parsed = JSON.parse(data);
    // Merge with defaults to handle new fields
    return { ...defaultStats, ...parsed };
  } catch {
    return { ...defaultStats };
  }
}

export function saveUserStats(stats: UserStats): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats:', e);
  }
}

export function resetUserStats(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function loadChatHistory(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(CHAT_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return parsed.map((msg: any) => ({
      ...msg,
      timestamp: new Date(msg.timestamp),
    }));
  } catch {
    return [];
  }
}

export function saveChatHistory(messages: ChatMessage[]): void {
  try {
    // Keep last 50 messages to avoid storage limits
    const trimmed = messages.slice(-50);
    localStorage.setItem(CHAT_KEY, JSON.stringify(trimmed));
  } catch (e) {
    console.error('Failed to save chat:', e);
  }
}

export function clearChatHistory(): void {
  localStorage.removeItem(CHAT_KEY);
}
