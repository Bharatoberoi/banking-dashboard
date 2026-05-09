import { Router } from 'express';
import { createEntry, deleteEntry, getCatalog, updateEntry } from '../controllers/catalogController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);
router.get('/', getCatalog);
router.post('/', requireRole('admin', 'editor'), createEntry);
router.put('/:id', requireRole('admin', 'editor'), updateEntry);
router.delete('/:id', requireRole('admin'), deleteEntry);

export default router;
