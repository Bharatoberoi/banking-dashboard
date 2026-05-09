import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import catalogRoutes from './routes/catalogRoutes.js';
import importExportRoutes from './routes/importExportRoutes.js';
import auditRoutes from './routes/auditRoutes.js';
import { ensureDataFiles } from './utils/fileStore.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();
ensureDataFiles();

const app = express();
const configuredOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    const isConfigured = configuredOrigins.includes(origin);
    const isLocalNetwork = /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+):5173$/.test(origin);
    callback(null, isConfigured || isLocalNetwork);
  },
  credentials: true
}));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'service-catalog-api' });
});

app.use('/api/auth', authRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api', importExportRoutes);
app.use('/api/audit', auditRoutes);
app.use(errorHandler);

export default app;
