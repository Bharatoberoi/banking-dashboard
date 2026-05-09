import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const bundledDataDir = path.join(__dirname, '..', 'data');
const dataDir = process.env.DATA_DIR || bundledDataDir;

const defaults = {
  'users.json': [],
  'catalog.json': [],
  'audit.json': []
};

export function dataPath(fileName) {
  return path.join(dataDir, fileName);
}

export function ensureDataFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  Object.entries(defaults).forEach(([file, value]) => {
    const target = dataPath(file);
    const bundledFile = path.join(bundledDataDir, file);
    if (!fs.existsSync(target)) {
      if (path.resolve(target) !== path.resolve(bundledFile) && fs.existsSync(bundledFile)) {
        fs.copyFileSync(bundledFile, target);
      } else {
        fs.writeFileSync(target, JSON.stringify(value, null, 2));
      }
    }
  });
}

export function readJson(fileName) {
  ensureDataFiles();
  const raw = fs.readFileSync(dataPath(fileName), 'utf-8');
  return raw.trim() ? JSON.parse(raw) : [];
}

export function writeJson(fileName, data) {
  ensureDataFiles();
  fs.writeFileSync(dataPath(fileName), JSON.stringify(data, null, 2));
}
