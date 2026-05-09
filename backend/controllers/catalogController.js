import { addAudit } from '../services/auditService.js';
import { createCatalogEntry, deleteCatalogEntry, listCatalog, updateCatalogEntry } from '../services/catalogService.js';
import { validateCatalogInput } from '../utils/validation.js';

export function getCatalog(req, res) {
  res.json(listCatalog());
}

export function createEntry(req, res) {
  const errors = validateCatalogInput(req.body);
  if (errors.length) return res.status(400).json({ message: 'Validation failed', errors });
  const entry = createCatalogEntry(req.body, req.user);
  addAudit(req.user, 'row_added', { id: entry.id, serviceCatalog: entry.serviceCatalog });
  const io = req.app.get('io');
  io.emit('row_added', entry);
  io.emit('catalog_updated', listCatalog());
  res.status(201).json(entry);
}

export function updateEntry(req, res) {
  const errors = validateCatalogInput(req.body);
  if (errors.length) return res.status(400).json({ message: 'Validation failed', errors });
  const entry = updateCatalogEntry(req.params.id, req.body, req.user);
  if (!entry) return res.status(404).json({ message: 'Entry not found' });
  addAudit(req.user, 'row_updated', { id: entry.id, serviceCatalog: entry.serviceCatalog });
  const io = req.app.get('io');
  io.emit('row_updated', entry);
  io.emit('catalog_updated', listCatalog());
  res.json(entry);
}

export function deleteEntry(req, res) {
  const deleted = deleteCatalogEntry(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Entry not found' });
  addAudit(req.user, 'row_deleted', { id: deleted.id, serviceCatalog: deleted.serviceCatalog });
  const io = req.app.get('io');
  io.emit('row_deleted', deleted.id);
  io.emit('catalog_updated', listCatalog());
  res.json({ id: deleted.id });
}
