import { Router } from 'express';
import { createUsage } from '../controllers/usageController';
import { billingSummary, currentUsage } from '../controllers/userController';

const router = Router();

router.post('/usage', createUsage);
router.get('/users/:id/current-usage', currentUsage);
router.get('/users/:id/billing-summary', billingSummary);

export default router;
