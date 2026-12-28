import { useEffect, useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router';
import Sidebar from '../components/admin/Sidebar';
import { getAdmin, setAdmin } from '../lib/auth';
import LucideIcon from '../components/LucideIcon';

// Browser storage can be blocked, so reads and writes are guarded.
const read = () => { try { return localStorage.getItem('tse-theme'); } catch { return null; } };

export default function AdminLayout() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => (read() ? read() === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches));

  // The admin CSS is scoped to .hs on <html>; remove it when leaving the admin.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('hs');
    root.classList.toggle('dark', dark);
    return () => root.classList.remove('hs', 'dark');
  }, [dark]);

  const toggleTheme = () => {
    try { localStorage.setItem('tse-theme', dark ? 'light' : 'dark'); } catch { /* ignore */ }
    setDark(!dark);
  };

  if (!getAdmin()) return <Navigate to="/admin/login" replace />;

  return (
    <div className="shell">
      <div className={`side-backdrop ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)} aria-hidden="true" />
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onToggle={() => setCollapsed(!collapsed)} onClose={() => setMobileOpen(false)} />
      <div className="shell-main">
        <header className="topbar">
          <button type="button" className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMobileOpen(true)}><LucideIcon name="menu" /></button>
          <form role="search" className="search" style={{ flex: '1 1 280px', maxWidth: 420, display: 'flex', gap: 8 }} onSubmit={(e) => { e.preventDefault(); navigate(`/admin/orders?q=${encodeURIComponent(String(new FormData(e.currentTarget).get('q')))}`); }}>
            <input name="q" className="input" type="search" aria-label="Search orders" placeholder="Search orders by number, phone or name" />
            <LucideIcon name="search" />
          </form>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
            <button type="button" className="icon-btn" aria-label="Switch light or dark theme" aria-pressed={dark} onClick={toggleTheme}><LucideIcon name={dark ? 'sun' : 'moon'} /></button>
            <button type="button" className="icon-btn" aria-label="Notifications" onClick={() => navigate('/admin/orders?status=Pending')}><LucideIcon name="bell" /></button>
            <span className="ava">{getAdmin()!.name[0].toUpperCase()}</span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setAdmin(null); navigate('/admin/login'); }}>Sign out</button>
          </div>
        </header>
        <main id="main"><Outlet /></main>
      </div>
    </div>
  );
}
