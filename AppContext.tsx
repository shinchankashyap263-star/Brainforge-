'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { UserStats, ChatMessage, Page } from '@/types';
import { defaultStats, loadUserStats, saveUserStats, loadChatHistory, saveChatHistory } from '@/lib/storage';
import { addXP, updateStreak, XP_TABLE } from '@/lib/xpSystem';

interface AppContextType {
  stats: UserStats;
  setStats: (stats: UserStats | ((prev: UserStats) => UserStats)) => void;
  chatMessages: ChatMessage[];
  setChatMessages: (messages: ChatMessage[]) => void;
  addChatMessage: (message: ChatMessage) => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  earnedXP: (amount: number, reason: string) => { leveledUp: boolean; newAchievements: string[] };
  showLevelUp: boolean;
  setShowLevelUp: (show: boolean) => void;
  showAchievement: string | null;
  setShowAchievement: (name: string | null) => void;
  xpAnimation: number | null;
  setXpAnimation: (amount: number | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [stats, setStatsState] = useState<UserStats>(defaultStats);
  const [chatMessages, setChatMessagesState] = useState<ChatMessage[]>([]);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [showAchievement, setShowAchievement] = useState<string | null>(null);
  const [xpAnimation, setXpAnimation] = useState<number | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Sync current page with URL
  useEffect(() => {
    const page: Page =
      pathname === '/coach' ? 'coach' :
      pathname === '/iq' ? 'iq' :
      pathname === '/profile' ? 'profile' : 'home';
    setCurrentPage(page);
  }, [pathname]);

  // Initialize data and streak on client mount
  useEffect(() => {
    const loadedStats = loadUserStats();
    const loadedChat = loadChatHistory();
    setChatMessagesState(loadedChat);

    const streakResult = updateStreak(loadedStats);
    if (streakResult.streakBonus) {
      const xpResult = addXP(streakResult.stats, XP_TABLE.daily_streak, 'Daily streak bonus!');
      setStatsState(xpResult.stats);
      saveUserStats(xpResult.stats);
    } else {
      setStatsState(streakResult.stats);
      saveUserStats(streakResult.stats);
    }

    setInitialized(true);
  }, []);

  const setStats = useCallback((newStats: UserStats | ((prev: UserStats) => UserStats)) => {
    if (typeof newStats === 'function') {
      setStatsState(prev => {
        const updated = (newStats as (prev: UserStats) => UserStats)(prev);
        saveUserStats(updated);
        return updated;
      });
    } else {
      setStatsState(newStats);
      saveUserStats(newStats);
    }
  }, []);

  const setChatMessages = useCallback((messages: ChatMessage[]) => {
    setChatMessagesState(messages);
    saveChatHistory(messages);
  }, []);

  const addChatMessage = useCallback((message: ChatMessage) => {
    setChatMessagesState(prev => {
      const updated = [...prev, message];
      saveChatHistory(updated);
      return updated;
    });
  }, []);

  const earnedXP = useCallback((amount: number, reason: string) => {
    setXpAnimation(amount);
    setTimeout(() => setXpAnimation(null), 1500);

    let xpResult: { stats: UserStats; leveledUp: boolean; newAchievements: string[] } | undefined;

    setStatsState(currentStats => {
      xpResult = addXP(currentStats, amount, reason);
      return xpResult.stats;
    });

    if (xpResult) {
      saveUserStats(xpResult.stats);

      if (xpResult.leveledUp) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 3000);
      }

      if (xpResult.newAchievements.length > 0) {
        for (const name of xpResult.newAchievements) {
          setShowAchievement(name);
          setTimeout(() => setShowAchievement(null), 3000);
        }
      }

      return { leveledUp: xpResult.leveledUp, newAchievements: xpResult.newAchievements };
    }

    return { leveledUp: false, newAchievements: [] };
  }, []);

  return (
    <AppContext.Provider
      value={{
        stats,
        setStats,
        chatMessages,
        setChatMessages,
        addChatMessage,
        currentPage,
        setCurrentPage,
        earnedXP,
        showLevelUp,
        setShowLevelUp,
        showAchievement,
        setShowAchievement,
        xpAnimation,
        setXpAnimation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
