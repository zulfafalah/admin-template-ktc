import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../state/theme';
import { NotificationsDropdown } from './NotificationsDropdown';
import { IcBell, IcSun, IcMoon, IcSearch } from './icons';
import { navGroups } from '../data/nav';
import { notifications } from '../data/notifications';

export function TopBar() {
  const { theme, toggle } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();

  const unreadCount = notifications.filter(n => n.unread).length;

  // per-page breadcrumb context label — distinct from the sidebar group name
  const crumbOverride: Record<string, string> = {
    dashboard: 'Ringkasan Toko',
  };

  // find breadcrumb from nav
  const path = location.pathname;
  let crumbGroup = '';
  let crumbTitle = 'Dashboard';
  for (const g of navGroups) {
    const it = g.items.find(i => i.to === path);
    if (it) { crumbGroup = crumbOverride[it.id] ?? g.label; crumbTitle = it.label; break; }
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        background: theme === 'dark' ? 'rgba(17,26,46,.85)' : 'rgba(255,255,255,.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border)',
        padding: '10px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      {/* Breadcrumb + title */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 500 }}>
          Admin{crumbGroup && <> <span style={{ opacity: 0.5 }}>›</span> {crumbGroup}</>}
        </div>
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.015em' }}>{crumbTitle}</div>
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 520, marginLeft: 16, position: 'relative' }}>
        <IcSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)', width: 14, height: 14 }} />
        <input
          placeholder="Cari produk, pesanan, pelanggan..."
          style={{
            width: '100%', height: 38, borderRadius: 10, border: '1px solid var(--border)',
            background: 'var(--surface-2)', padding: '0 44px 0 34px', fontSize: 12.5, outline: 'none',
          }}
        />
        <kbd style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', padding: '2px 6px', borderRadius: 5, border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--muted)', fontSize: 10.5, fontFamily: "'JetBrains Mono',monospace" }}>
          ⌘K
        </kbd>
      </div>

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', marginLeft: 'auto' }}>
        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(o => !o)}
            style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', cursor: 'pointer', position: 'relative', overflow: 'visible' }}
          >
            <IcBell width={16} height={16} />
            {unreadCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -6, minWidth: 18, height: 18, padding: '0 5px', background: 'var(--danger)', color: '#fff', borderRadius: 9, fontSize: 10.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--surface)', fontFamily: "'JetBrains Mono',monospace", boxShadow: '0 2px 6px rgba(225,29,72,.35)' }}>
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && <NotificationsDropdown onClose={() => setNotifOpen(false)} />}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          title={`Ubah ke mode ${theme === 'dark' ? 'terang' : 'gelap'}`}
          style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', cursor: 'pointer' }}
        >
          {theme === 'dark' ? <IcSun width={16} height={16} /> : <IcMoon width={16} height={16} />}
        </button>

        {/* User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 10px 4px 4px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', cursor: 'pointer' }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg,#F59E0B,#E11D48)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11 }}>
            RH
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' }}>Rizal H.</div>
            <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>Super Admin</div>
          </div>
          <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </header>
  );
}
