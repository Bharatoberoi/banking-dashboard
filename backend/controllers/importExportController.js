import fs from 'fs';
import xlsx from 'xlsx';
import { parse } from 'csv-parse/sync';
import { listCatalog, replaceCatalog } from '../services/catalogService.js';
import { addAudit } from '../services/auditService.js';

export function importCatalog(req, res) {
  if (!req.file) return res.status(400).json({ message: 'Upload a CSV or XLSX file' });
  const extension = req.file.originalname.split('.').pop().toLowerCase();
  let rows = [];

  if (extension === 'csv') {
    rows = parse(fs.readFileSync(req.file.path, 'utf-8'), { columns: true, skip_empty_lines: true, trim: true });
  } else if (['xlsx', 'xls'].includes(extension)) {
    const workbook = xlsx.readFile(req.file.path);
    rows = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
  } else {
    return res.status(400).json({ message: 'Only CSV, XLS, and XLSX files are supported' });
  }

  const catalog = replaceCatalog(rows, req.user);
  fs.unlink(req.file.path, () => {});
  addAudit(req.user, 'catalog_imported', { rows: catalog.length });
  req.app.get('io').emit('catalog_updated', catalog);
  res.json({ rows: catalog.length, catalog });
}

export function exportCatalog(req, res) {
  const catalog = listCatalog();
  const csv = xlsx.utils.sheet_to_csv(xlsx.utils.json_to_sheet(catalog));
  addAudit(req.user, 'catalog_exported', { rows: catalog.length });
  res.header('Content-Type', 'text/csv');
  res.attachment('service-catalog.csv');
  res.send(csv);
}
