'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Page } from '@/types';

interface NavItem {
  id: Page;
  icon: string;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { id: 'home', icon: '🏠', label: 'Home', href: '/' },
  { id: 'coach', icon: '💬', label: 'Coach', href: '/coach' },
  { id: 'iq', icon: '🧠', label: 'IQ Lab', href: '/iq' },
  { id: 'profile', icon: '👤', label: 'Profile', href: '/profile' },
];

export default function BottomNav() {
  const { currentPage, setCurrentPage } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass safe-bottom border-t border-white/5">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-4">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setCurrentPage(item.id)}
            className={`flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-all duration-200 min-w-[60px] ${
              currentPage === item.id
                ? 'bg-accent/20 text-accent-light'
                : 'text-dark-400 hover:text-dark-200'
            }`}
          >
            <span className={`text-xl transition-transform duration-200 ${
              currentPage === item.id ? 'scale-110' : ''
            }`}>
              {item.icon}
            </span>
            <span className={`text-[10px] font-medium ${
              currentPage === item.id ? 'text-accent-light' : ''
            }`}>
              {item.label}
            </span>
            {currentPage === item.id && (
              <div className="w-1 h-1 rounded-full bg-accent-light mt-0.5" />
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
}
