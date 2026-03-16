import { openaiService } from './openai.service';
import { ChatResponseDto } from '@/dtos/chat.dto';

class ChatService {
  async sendMessage(message: string): Promise<ChatResponseDto> {
    const answer = await openaiService.chat(message);
    return { answer };
  }
}

export const chatService = new ChatService();
