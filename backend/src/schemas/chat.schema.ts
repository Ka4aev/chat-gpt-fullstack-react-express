import { z } from 'zod';

export const chatRequestSchema = z.object({
  message: z.string()
    .min(1, 'Message cannot be empty')
    .max(2000, 'Message too long')
    .trim()
});

export type ChatRequestDto = z.infer<typeof chatRequestSchema>;
