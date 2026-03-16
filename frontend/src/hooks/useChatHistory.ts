import { useEffect, useState } from 'react';
import { ChatMessage } from '../types/chat';
import { getCookie, setCookie, deleteCookie } from '../utils/cookies';

const HISTORY_COOKIE_KEY = 'chat_history';
const MAX_HISTORY_ITEMS = 20;

export const useChatHistory = () => {
  const [history, setHistory] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const raw = getCookie(HISTORY_COOKIE_KEY);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as Array<{ q: string; a: string; ts: number }>;
      if (Array.isArray(parsed)) {
        const messages: ChatMessage[] = parsed.map(item => ({
          question: item.q,
          answer: item.a,
          timestamp: item.ts,
        }));
        setHistory(messages);
      }
    } catch {
      // ignore invalid JSON
    }
  }, []);

  useEffect(() => {
    const serialized = history.map(msg => ({
      q: msg.question,
      a: msg.answer,
      ts: msg.timestamp,
    }));
    setCookie(HISTORY_COOKIE_KEY, JSON.stringify(serialized));
  }, [history]);

  const addMessage = (question: string, answer: string) => {
    const newMessage: ChatMessage = {
      question,
      answer,
      timestamp: Date.now(),
    };
    setHistory(prev => [newMessage, ...prev].slice(0, MAX_HISTORY_ITEMS));
  };

  const clearHistory = () => {
    setHistory([]);
    deleteCookie(HISTORY_COOKIE_KEY);
  };

  return {
    history,
    addMessage,
    clearHistory,
  };
};
