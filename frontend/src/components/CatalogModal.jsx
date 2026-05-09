import { X } from 'lucide-react';
import { criticalities, emptyCatalogForm, statuses } from '../utils/catalog.js';

const fields = [
  ['year', 'Year'],
  ['managementHierarchy', 'Management Hierarchy'],
  ['l3Service', 'L3 Service'],
  ['genericService', 'Generic Service'],
  ['serviceCatalog', 'Service Catalog'],
  ['providing', 'Providing'],
  ['receiving', 'Receiving'],
  ['owner', 'Owner']
];

export default function CatalogModal({ open, row, onClose, onChange, onSave, saving }) {
  if (!open) return null;
  const form = row || emptyCatalogForm;

  function setField(key, value) {
    onChange({ ...form, [key]: value });
  }

  function submit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <form onSubmit={submit} className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white shadow-portal">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-950">{form.id ? 'Edit catalog entry' : 'Add catalog entry'}</h3>
            <p className="text-sm text-slate-500">Changes broadcast to connected users after save.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close modal"><X size={18} /></button>
        </div>
        <div className="grid gap-4 p-6 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Status
            <select value={form.status} onChange={(event) => setField('status', event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500">
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">Criticality
            <select value={form.criticality} onChange={(event) => setField('criticality', event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500">
              {criticalities.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          {fields.map(([key, label]) => (
            <label key={key} className="text-sm font-medium text-slate-700">{label}
              <input value={form[key] || ''} onChange={(event) => setField(key, event.target.value)} required className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500" />
            </label>
          ))}
        </div>
        <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
          <button disabled={saving} className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">{saving ? 'Saving...' : 'Save entry'}</button>
        </div>
      </form>
    </div>
  );
}
