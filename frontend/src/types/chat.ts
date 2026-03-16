export interface ChatMessage {
  question: string;
  answer: string;
  timestamp: number;
}

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  answer: string;
}

export type ChatHistory = ChatMessage[];
