import { Router } from 'express';
import { getAudit } from '../controllers/auditController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAuth, requireRole('admin'), getAudit);

export default router;
