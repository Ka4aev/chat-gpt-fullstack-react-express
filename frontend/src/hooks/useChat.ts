import { useState } from 'react';
import { chatService } from '../services/chat.service';

export const useChat = (onSuccess: (question: string, answer: string) => void) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (message: string) => {
    if (!message.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await chatService.sendMessage(message);
      onSuccess(message, response.answer);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    sendMessage,
    clearError: () => setError(null),
  };
};
