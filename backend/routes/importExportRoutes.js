import { Router } from 'express';
import { exportCatalog, importCatalog } from '../controllers/importExportController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();
router.post('/import', requireAuth, requireRole('admin', 'editor'), upload.single('file'), importCatalog);
router.get('/export', requireAuth, exportCatalog);

export default router;
