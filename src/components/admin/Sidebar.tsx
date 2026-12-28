import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { navGroups, settingsLinks } from '../../lib/adminNav';
import { shop } from '../../lib/mock';
import Attribution from '../Attribution';
import LucideIcon from '../LucideIcon';

type Props = { collapsed: boolean; mobileOpen: boolean; onToggle: () => void; onClose: () => void };

export default function Sidebar({ collapsed, mobileOpen, onToggle, onClose }: Props) {
  const { pathname } = useLocation();
  const [settingsOpen, setSettingsOpen] = useState(pathname.startsWith('/admin/settings'));
  const rail = collapsed && !mobileOpen;

  return (
    <aside aria-label="Admin menu" className={`side ${rail ? 'col' : ''} ${mobileOpen ? 'open' : ''}`} onClick={(e) => (e.target as HTMLElement).closest('a') && onClose()}>
      <div className="side-h">
        <Link to="/admin" className="logo" aria-label="Dashboard">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" fill="#fff" /><rect x="13" y="3" width="8" height="8" rx="2" fill="#fff" opacity=".6" /><rect x="3" y="13" width="8" height="8" rx="2" fill="#fff" opacity=".6" /><rect x="13" y="13" width="8" height="8" rx="2" fill="#fff" /></svg>
        </Link>
        <Link to="/admin" className="shop" style={{ fontSize: 17, fontWeight: 600, color: 'var(--link)', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{shop.name}</Link>
        <button type="button" className="icon-btn collapse-btn" aria-label="Collapse menu" onClick={onToggle}><LucideIcon name="chevrons-left" className="i i-sm" /></button>
        {mobileOpen && <button type="button" className="icon-btn" aria-label="Close menu" onClick={onClose}><LucideIcon name="x" /></button>}
      </div>
      <nav aria-label="Admin" style={{ flex: 1, padding: 12 }}>
        {rail && <button type="button" className="nav-i" aria-label="Expand menu" onClick={onToggle}><LucideIcon name="chevrons-right" /></button>}
        {navGroups.map((group, i) => (
          <div key={group.label ?? i}>
            {group.label && <p className="lbl-caps">{group.label}</p>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {group.items.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/admin' || item.to === '/admin/customers'} title={item.label} className={({ isActive }) => `nav-i ${isActive ? 'on' : ''}`}>
                  <LucideIcon name={item.icon} /><span className="lbl">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
        <div style={{ marginTop: 16 }}>
          <button type="button" className="nav-i" aria-expanded={settingsOpen} onClick={() => { if (rail) onToggle(); setSettingsOpen(rail || !settingsOpen); }}>
            <LucideIcon name="settings" /><span className="lbl">Settings</span>
          </button>
          {settingsOpen && (
            <div className="sub-nav">
              {settingsLinks.map((l) => <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'on' : '')}>{l.label}</NavLink>)}
            </div>
          )}
        </div>
      </nav>
      <div style={{ padding: 12, borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <NavLink to="/admin/profile" className={({ isActive }) => `nav-i ${isActive ? 'on' : ''}`}><LucideIcon name="user" /><span className="lbl">My profile</span></NavLink>
        <Link to="/" target="_blank" className="btn btn-primary" style={{ width: '100%' }}><LucideIcon name="store" /><span className="lbl">View store</span></Link>
        <div className="credit k" style={{ textAlign: 'center' }}><Attribution /></div>
      </div>
    </aside>
  );
}
