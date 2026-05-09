import { v4 as uuid } from 'uuid';
import { readJson, writeJson } from '../utils/fileStore.js';
import { normalizeCatalogInput } from '../utils/validation.js';

export function listCatalog() {
  return readJson('catalog.json');
}

export function createCatalogEntry(input, user) {
  const catalog = listCatalog();
  const now = new Date().toISOString();
  const entry = {
    id: uuid(),
    ...normalizeCatalogInput(input),
    createdBy: user.username,
    updatedBy: user.username,
    createdAt: now,
    updatedAt: now
  };
  catalog.unshift(entry);
  writeJson('catalog.json', catalog);
  return entry;
}

export function updateCatalogEntry(id, input, user) {
  const catalog = listCatalog();
  const index = catalog.findIndex((row) => row.id === id);
  if (index === -1) return null;
  const updated = {
    ...catalog[index],
    ...normalizeCatalogInput(input),
    updatedBy: user.username,
    updatedAt: new Date().toISOString()
  };
  catalog[index] = updated;
  writeJson('catalog.json', catalog);
  return updated;
}

export function deleteCatalogEntry(id) {
  const catalog = listCatalog();
  const target = catalog.find((row) => row.id === id);
  if (!target) return null;
  writeJson('catalog.json', catalog.filter((row) => row.id !== id));
  return target;
}

export function replaceCatalog(entries, user) {
  const now = new Date().toISOString();
  const normalized = entries.map((entry) => ({
    id: entry.id || uuid(),
    status: entry.status || entry.Status || 'Draft',
    year: String(entry.year || entry.Year || new Date().getFullYear()),
    managementHierarchy: entry.managementHierarchy || entry['Management Hierarchy'] || '',
    l3Service: entry.l3Service || entry['L3 Service'] || '',
    genericService: entry.genericService || entry['Generic Service'] || '',
    serviceCatalog: entry.serviceCatalog || entry['Service Catalog'] || '',
    providing: entry.providing || entry.Providing || '',
    receiving: entry.receiving || entry.Receiving || '',
    criticality: entry.criticality || entry.Criticality || 'Medium',
    owner: entry.owner || entry.Owner || user.username,
    createdBy: user.username,
    updatedBy: user.username,
    createdAt: now,
    updatedAt: now
  }));
  writeJson('catalog.json', normalized);
  return normalized;
}
