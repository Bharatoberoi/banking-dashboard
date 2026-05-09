import { listAudit } from '../services/auditService.js';

export function getAudit(req, res) {
  res.json(listAudit());
}
