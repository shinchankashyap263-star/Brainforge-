'use client';

import React from 'react';
import { ChatMessage as ChatMessageType } from '@/types';
import GrammarCorrection from './GrammarCorrection';
import FluencyScore from './FluencyScore';

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessageComponent({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  // Parse markdown-like bold
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <div key={i} className={i > 0 ? 'mt-1' : ''}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
            }
            return <span key={j}>{part}</span>;
          })}
        </div>
      );
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-up`}>
      <div className={`max-w-[85%] ${isUser ? 'order-1' : ''}`}>
        {!isUser && (
          <div className="flex items-center gap-1.5 mb-1.5 ml-1">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-[10px]">
              🤖
            </div>
            <span className="text-[10px] text-dark-400 font-medium">AI Coach</span>
          </div>
        )}
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-gradient-to-br from-accent to-accent-dark text-white rounded-br-md'
              : 'bg-dark-800 text-dark-200 rounded-bl-md border border-white/5'
          }`}
        >
          {renderContent(message.content)}
        </div>

        {message.grammarCorrections && message.grammarCorrections.length > 0 && (
          <div className="mt-2">
            <GrammarCorrection corrections={message.grammarCorrections} />
          </div>
        )}

        {message.fluencyScore && (
          <div className="mt-2">
            <FluencyScore score={message.fluencyScore} />
          </div>
        )}

        <div className={`text-[10px] text-dark-500 mt-1 ${isUser ? 'text-right mr-1' : 'ml-1'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
