import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: 'admin', password: 'admin123' });
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    setError('');
    try {
      await login(form.username, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in');
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-lg bg-white p-8 shadow-portal">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-600">Service Catalog</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-950">Sign in to dashboard</h1>
        <div className="mt-8 space-y-4">
          <label className="block text-sm font-medium text-slate-700">Username
            <input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500" />
          </label>
          <label className="block text-sm font-medium text-slate-700">Password
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500" />
          </label>
        </div>
        {error && <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
        <button className="mt-6 w-full rounded-lg bg-slate-950 py-3 text-sm font-semibold text-white hover:bg-slate-800">Login</button>
        <p className="mt-4 text-center text-sm text-slate-500">Need an account? <Link className="font-semibold text-cyan-700" to="/register">Register</Link></p>
      </form>
    </main>
  );
}
