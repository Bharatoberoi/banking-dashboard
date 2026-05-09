import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, FileClock, LogOut, Menu, Settings, UploadCloud } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const nav = [
  { to: '/', label: 'Catalog Rows', icon: BarChart3 },
  { to: '/imports', label: 'Imports', icon: UploadCloud },
  { to: '/audit', label: 'Audit Logs', icon: FileClock },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-panel lg:flex">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-slate-950 text-white lg:flex">
        <div className="border-b border-white/10 px-6 py-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">Admin Portal</p>
          <h1 className="mt-2 text-xl font-semibold">Service Catalog</h1>
        </div>
        <nav className="flex-1 space-y-2 px-4 py-5">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-5">
          <div className="rounded-lg bg-white/10 p-4">
            <p className="text-sm font-semibold">{user?.username}</p>
            <p className="text-xs capitalize text-slate-300">{user?.role}</p>
          </div>
          <button onClick={handleLogout} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 lg:pl-72">
        <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 bg-slate-950 px-4 py-3 text-white lg:hidden">
          <Menu size={18} className="shrink-0 text-cyan-300" />
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-white text-slate-950' : 'text-slate-300'}`}>
              {item.label}
            </NavLink>
          ))}
        </div>
        <Outlet />
      </main>
    </div>
  );
}
