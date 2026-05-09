import { ArrowDownUp, Pencil, Trash2 } from 'lucide-react';
import SkeletonTable from './SkeletonTable.jsx';
import StatusBadge from './StatusBadge.jsx';
import { formatDate } from '../utils/catalog.js';

const columns = [
  ['status', 'Status'],
  ['year', 'Year'],
  ['managementHierarchy', 'Management Hierarchy'],
  ['l3Service', 'L3 Service'],
  ['genericService', 'Generic Service'],
  ['serviceCatalog', 'Service Catalog'],
  ['providing', 'Providing'],
  ['receiving', 'Receiving'],
  ['criticality', 'Criticality'],
  ['owner', 'Owner'],
  ['updatedAt', 'Last Updated']
];

export default function CatalogTable({ rows, loading, touchedRow, onEdit, onDelete, sort, setSort }) {
  function toggleSort(key) {
    setSort((current) => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' }));
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        {loading ? <SkeletonTable /> : (
          <table className="min-w-[1280px] w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {columns.map(([key, label]) => (
                  <th key={key} className="whitespace-nowrap px-4 py-3 font-semibold">
                    <button onClick={() => toggleSort(key)} className="inline-flex items-center gap-1 hover:text-slate-950">{label}<ArrowDownUp size={13} /></button>
                  </th>
                ))}
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.id} className={`${touchedRow === row.id ? 'row-updated' : ''} transition hover:bg-slate-50`}>
                  <td className="px-4 py-3"><StatusBadge value={row.status} /></td>
                  <td className="px-4 py-3 text-slate-700">{row.year}</td>
                  <td className="px-4 py-3 text-slate-700">{row.managementHierarchy}</td>
                  <td className="px-4 py-3 font-medium text-slate-950">{row.l3Service}</td>
                  <td className="px-4 py-3 text-slate-700">{row.genericService}</td>
                  <td className="px-4 py-3 font-medium text-slate-950">{row.serviceCatalog}</td>
                  <td className="px-4 py-3 text-slate-700">{row.providing}</td>
                  <td className="px-4 py-3 text-slate-700">{row.receiving}</td>
                  <td className="px-4 py-3"><StatusBadge value={row.criticality} type="criticality" /></td>
                  <td className="px-4 py-3 text-slate-700">{row.owner}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(row.updatedAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => onEdit(row)} className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-cyan-700" aria-label="Edit row"><Pencil size={16} /></button>
                      <button onClick={() => onDelete(row.id)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700" aria-label="Delete row"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {!loading && rows.length === 0 && <div className="p-10 text-center text-sm text-slate-500">No catalog entries match the current filters.</div>}
    </div>
  );
}
