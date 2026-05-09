import { v4 as uuid } from 'uuid';
import { readJson, writeJson } from '../utils/fileStore.js';

export function addAudit(user, action, details = {}) {
  const audit = readJson('audit.json');
  const entry = {
    id: uuid(),
    user: user?.username || 'system',
    role: user?.role || 'system',
    action,
    details,
    timestamp: new Date().toISOString()
  };
  audit.unshift(entry);
  writeJson('audit.json', audit.slice(0, 500));
  return entry;
}

export function listAudit() {
  return readJson('audit.json');
}
