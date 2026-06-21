import { UserStats, XPEvent } from '@/types';

export const XP_TABLE: Record<string, number> = {
  message_sent: 5,
  grammar_perfect: 10,
  iq_correct: 15,
  iq_wrong: 3,
  iq_test_complete: 25,
  daily_streak: 20,
  achievement_unlocked: 50,
};

export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.3, level - 1));
}

export function calculateLevel(xp: number): { level: number; currentLevelXP: number; neededXP: number } {
  let level = 1;
  let remainingXP = xp;

  while (true) {
    const needed = xpForLevel(level);
    if (remainingXP < needed) break;
    remainingXP -= needed;
    level++;
  }

  return {
    level,
    currentLevelXP: remainingXP,
    neededXP: xpForLevel(level),
  };
}

export function addXP(stats: UserStats, amount: number, reason: string): { stats: UserStats; leveledUp: boolean; newAchievements: string[] } {
  const newStats = { ...stats };
  const oldLevelInfo = calculateLevel(newStats.xp);

  newStats.xp += amount;

  const newLevelInfo = calculateLevel(newStats.xp);
  const leveledUp = newLevelInfo.level > oldLevelInfo.level;
  newStats.level = newLevelInfo.level;

  const newAchievements = checkAchievements(newStats);

  return { stats: newStats, leveledUp, newAchievements };
}

export function updateStreak(stats: UserStats): { stats: UserStats; streakBonus: boolean } {
  const today = new Date().toISOString().split('T')[0];
  const newStats = { ...stats };

  if (newStats.lastActiveDate === today) {
    return { stats: newStats, streakBonus: false };
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (newStats.lastActiveDate === yesterdayStr) {
    newStats.streak += 1;
  } else if (newStats.lastActiveDate !== today) {
    newStats.streak = 1;
  }

  newStats.lastActiveDate = today;

  const streakBonus = newStats.streak > 1;
  return { stats: newStats, streakBonus };
}

function checkAchievements(stats: UserStats): string[] {
  const newUnlocks: string[] = [];
  const now = new Date().toISOString();

  const checks: { id: string; condition: boolean }[] = [
    { id: 'first_message', condition: stats.messagesSent >= 1 },
    { id: 'first_iq', condition: stats.iqHistory.length >= 1 },
    { id: 'streak_3', condition: stats.streak >= 3 },
    { id: 'streak_7', condition: stats.streak >= 7 },
    { id: 'level_5', condition: stats.level >= 5 },
    { id: 'level_10', condition: stats.level >= 10 },
    { id: 'iq_80', condition: stats.iqHistory.some(h => h.score >= 80) },
    { id: 'messages_50', condition: stats.messagesSent >= 50 },
    { id: 'perfect_iq', condition: stats.iqHistory.some(h => h.correct === 10) },
    { id: 'xp_1000', condition: stats.xp >= 1000 },
  ];

  for (const check of checks) {
    const achievement = stats.achievements.find(a => a.id === check.id);
    if (achievement && !achievement.unlocked && check.condition) {
      achievement.unlocked = true;
      achievement.unlockedAt = now;
      newUnlocks.push(achievement.title);
    }
  }

  return newUnlocks;
}
