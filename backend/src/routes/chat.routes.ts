import { Router } from 'express';
import { chat } from '@/controllers/chat.controller';
import { validate } from '@/middleware/validate';
import { chatRequestSchema } from '@/schemas/chat.schema';
import { chatRateLimiter } from '@/middleware/rateLimiter';

const router = Router();

router.post('/chat', chatRateLimiter, validate(chatRequestSchema), chat);

export default router;
