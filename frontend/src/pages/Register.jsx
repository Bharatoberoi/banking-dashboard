import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', role: 'viewer' });
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    setError('');
    try {
      await register(form.username, form.password, form.role);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register');
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-lg bg-white p-8 shadow-portal">
        <h1 className="text-2xl font-semibold text-slate-950">Create account</h1>
        <div className="mt-8 space-y-4">
          <input placeholder="Username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500" />
          <input placeholder="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500" />
          <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-cyan-500">
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        {error && <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
        <button className="mt-6 w-full rounded-lg bg-slate-950 py-3 text-sm font-semibold text-white hover:bg-slate-800">Register</button>
        <p className="mt-4 text-center text-sm text-slate-500"><Link className="font-semibold text-cyan-700" to="/login">Back to login</Link></p>
      </form>
    </main>
  );
}
