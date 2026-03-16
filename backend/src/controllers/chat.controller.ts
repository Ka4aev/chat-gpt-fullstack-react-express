import { NextFunction, Request, Response } from 'express';
import { chatService } from '@/services/chat.service';
import { ChatRequestDto } from '@/dtos/chat.dto';

export const chat = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { message } = req.body as ChatRequestDto;
    const response = await chatService.sendMessage(message);
    res.json(response);
  } catch (error) {
    next(error);
  }
};
