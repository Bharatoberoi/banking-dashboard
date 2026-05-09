export const emptyCatalogForm = {
  status: 'Draft',
  year: '2026',
  managementHierarchy: '',
  l3Service: '',
  genericService: '',
  serviceCatalog: '',
  providing: '',
  receiving: '',
  criticality: 'Medium',
  owner: ''
};

export const statuses = ['Draft', 'In Review', 'Completed', 'Retired'];
export const criticalities = ['Low', 'Medium', 'High', 'Critical'];

export function formatDate(value) {
  if (!value) return '-';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export function getStats(rows) {
  return {
    total: rows.length,
    completed: rows.filter((row) => row.status === 'Completed').length,
    critical: rows.filter((row) => row.criticality === 'Critical').length,
    draft: rows.filter((row) => row.status === 'Draft').length
  };
}
