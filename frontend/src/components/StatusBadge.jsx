const statusStyles = {
  Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'In Review': 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  Draft: 'bg-slate-100 text-slate-700 ring-slate-200',
  Retired: 'bg-rose-50 text-rose-700 ring-rose-200'
};

const criticalityStyles = {
  Critical: 'bg-rose-50 text-rose-700 ring-rose-200',
  High: 'bg-amber-50 text-amber-700 ring-amber-200',
  Medium: 'bg-blue-50 text-blue-700 ring-blue-200',
  Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
};

export default function StatusBadge({ value, type = 'status' }) {
  const styles = type === 'criticality' ? criticalityStyles : statusStyles;
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${styles[value] || 'bg-slate-100 text-slate-700 ring-slate-200'}`}>{value}</span>;
}
