import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Plus, Upload } from 'lucide-react';
import Header from '../components/Header.jsx';
import StatCard from '../components/StatCard.jsx';
import CatalogTable from '../components/CatalogTable.jsx';
import CatalogModal from '../components/CatalogModal.jsx';
import { useCatalogSocket } from '../hooks/useCatalogSocket.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { api, downloadCsv } from '../services/api.js';
import { criticalities, emptyCatalogForm, getStats, statuses } from '../utils/catalog.js';
import { useToast } from '../context/ToastContext.jsx';

export default function Dashboard() {
  const { notify } = useToast();
  const fileRef = useRef(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [status, setStatus] = useState('All');
  const [criticality, setCriticality] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [saving, setSaving] = useState(false);
  const [touchedRow, setTouchedRow] = useState(null);
  const [sort, setSort] = useState({ key: 'updatedAt', direction: 'desc' });
  const [page, setPage] = useState(1);
  const [darkMode, setDarkMode] = useState(false);

  const onCatalogUpdated = useCallback((catalog) => setRows(catalog), []);
  const onRowTouched = useCallback((id) => {
    setTouchedRow(id);
    setTimeout(() => setTouchedRow(null), 1400);
  }, []);
  const { connected, onlineUsers } = useCatalogSocket({ onCatalogUpdated, onRowTouched });

  useEffect(() => {
    api.get('/catalog').then(({ data }) => setRows(data)).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const stats = useMemo(() => getStats(rows), [rows]);
  const filtered = useMemo(() => {
    const term = debouncedSearch.toLowerCase();
    return rows
      .filter((row) => status === 'All' || row.status === status)
      .filter((row) => criticality === 'All' || row.criticality === criticality)
      .filter((row) => Object.values(row).join(' ').toLowerCase().includes(term))
      .sort((a, b) => {
        const left = String(a[sort.key] || '');
        const right = String(b[sort.key] || '');
        return sort.direction === 'asc' ? left.localeCompare(right) : right.localeCompare(left);
      });
  }, [rows, debouncedSearch, status, criticality, sort]);

  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pagedRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  function openAdd() {
    setEditingRow({ ...emptyCatalogForm });
    setModalOpen(true);
  }

  async function saveModal(row) {
    setSaving(true);
    try {
      if (row.id) await api.put(`/catalog/${row.id}`, row);
      else await api.post('/catalog', row);
      setModalOpen(false);
      notify('Catalog entry saved');
    } finally {
      setSaving(false);
    }
  }

  async function deleteRow(id) {
    if (!confirm('Delete this catalog entry?')) return;
    await api.delete(`/catalog/${id}`);
    notify('Catalog entry deleted');
  }

  async function exportRows() {
    const response = await downloadCsv();
    const url = URL.createObjectURL(response.data);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'service-catalog.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function importFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const body = new FormData();
    body.append('file', file);
    await api.post('/import', body, { headers: { 'Content-Type': 'multipart/form-data' } });
    notify('Catalog imported');
    event.target.value = '';
  }

  return (
    <div className="min-h-screen">
      <Header title="Catalog Rows" subtitle="Collaborative enterprise service catalog operations" search={search} setSearch={setSearch} connected={connected} onlineUsers={onlineUsers} darkMode={darkMode} setDarkMode={setDarkMode} />
      <section className="space-y-6 p-4 md:p-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total rows" value={stats.total} accent="bg-cyan-500" />
          <StatCard label="Completed" value={stats.completed} accent="bg-emerald-500" />
          <StatCard label="Critical" value={stats.critical} accent="bg-rose-500" />
          <StatCard label="Draft" value={stats.draft} accent="bg-slate-500" />
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm xl:flex-row xl:items-center">
          <div className="flex flex-col gap-3 sm:flex-row">
            <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">
              <option>All</option>{statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={criticality} onChange={(event) => { setCriticality(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600">
              <option>All</option>{criticalities.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap gap-3">
            <input ref={fileRef} onChange={importFile} type="file" accept=".csv,.xls,.xlsx" className="hidden" />
            <button onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Upload size={16} /> Import CSV/XLSX</button>
            <button onClick={exportRows} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Download size={16} /> Export CSV</button>
            <button onClick={openAdd} className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"><Plus size={16} /> Add row</button>
          </div>
        </div>

        <CatalogTable rows={pagedRows} loading={loading} touchedRow={touchedRow} onEdit={(row) => { setEditingRow({ ...row }); setModalOpen(true); }} onDelete={deleteRow} sort={sort} setSort={setSort} />
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>Showing {pagedRows.length} of {filtered.length} rows</span>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage((value) => value - 1)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 disabled:opacity-50">Previous</button>
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-2">{page} / {pageCount}</span>
            <button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 disabled:opacity-50">Next</button>
          </div>
        </div>
      </section>
      <CatalogModal open={modalOpen} row={editingRow} saving={saving} onClose={() => setModalOpen(false)} onChange={setEditingRow} onSave={saveModal} />
    </div>
  );
}
