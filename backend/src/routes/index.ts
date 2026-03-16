import { Router } from 'express';
import healthRoutes from './health.routes';
import chatRoutes from './chat.routes';

const router = Router();

router.use('/api', healthRoutes);
router.use('/api', chatRoutes);

export default router;
