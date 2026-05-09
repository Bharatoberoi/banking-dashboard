export const statuses = ['Draft', 'In Review', 'Completed', 'Retired'];
export const criticalities = ['Low', 'Medium', 'High', 'Critical'];

export function validateCatalogInput(body) {
  const errors = [];
  const required = ['status', 'year', 'managementHierarchy', 'l3Service', 'genericService', 'serviceCatalog', 'providing', 'receiving', 'criticality', 'owner'];
  required.forEach((field) => {
    if (!body[field] || String(body[field]).trim() === '') errors.push(`${field} is required`);
  });
  if (body.status && !statuses.includes(body.status)) errors.push('Invalid status');
  if (body.criticality && !criticalities.includes(body.criticality)) errors.push('Invalid criticality');
  if (body.year && !/^\d{4}$/.test(String(body.year))) errors.push('Year must be four digits');
  return errors;
}

export function normalizeCatalogInput(body) {
  return {
    status: body.status?.trim(),
    year: String(body.year || '').trim(),
    managementHierarchy: body.managementHierarchy?.trim(),
    l3Service: body.l3Service?.trim(),
    genericService: body.genericService?.trim(),
    serviceCatalog: body.serviceCatalog?.trim(),
    providing: body.providing?.trim(),
    receiving: body.receiving?.trim(),
    criticality: body.criticality?.trim(),
    owner: body.owner?.trim()
  };
}
