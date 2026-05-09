import { useAuth } from '../context/AuthContext.jsx';

export default function Settings() {
  const { user } = useAuth();
  return (
    <div className="space-y-6 p-8">
      <div>
        <h2 className="text-2xl font-semibold text-slate-950">Settings</h2>
        <p className="mt-2 text-slate-500">Current session and environment configuration.</p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div><dt className="text-sm text-slate-500">Username</dt><dd className="mt-1 font-semibold text-slate-950">{user?.username}</dd></div>
          <div><dt className="text-sm text-slate-500">Role</dt><dd className="mt-1 font-semibold capitalize text-slate-950">{user?.role}</dd></div>
          <div><dt className="text-sm text-slate-500">API</dt><dd className="mt-1 font-semibold text-slate-950">localhost:3000</dd></div>
        </dl>
      </div>
    </div>
  );
}
