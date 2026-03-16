import { api } from './api';
import { ChatRequest, ChatResponse } from '../types/chat';

export const chatService = {
  sendMessage: (message: string): Promise<ChatResponse> => {
    return api.post<ChatResponse>('/chat', { message } as ChatRequest);
  }
};
