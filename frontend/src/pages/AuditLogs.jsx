import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { formatDate } from '../utils/catalog.js';

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/audit').then(({ data }) => setLogs(data)).catch((err) => setError(err.response?.data?.message || 'Unable to load audit logs'));
  }, []);

  return (
    <div className="space-y-6 p-8">
      <div>
        <h2 className="text-2xl font-semibold text-slate-950">Audit Logs</h2>
        <p className="mt-2 text-slate-500">Recent security and catalog activity.</p>
      </div>
      {error && <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">{error}</div>}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-4 py-3">User</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Time</th></tr></thead>
          <tbody className="divide-y divide-slate-100">{logs.map((log) => <tr key={log.id}><td className="px-4 py-3">{log.user}</td><td className="px-4 py-3">{log.action}</td><td className="px-4 py-3 text-slate-500">{formatDate(log.timestamp)}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
