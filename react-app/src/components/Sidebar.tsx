import { NavLink } from 'react-router-dom';
import { navGroups } from '../data/nav';

export function Sidebar() {
  return (
    <aside
      style={{
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '18px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, letterSpacing: '-0.02em' }}>
          K
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: '-0.01em' }}>KTC Racing</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>Admin Console</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navGroups.map(group => (
          <div key={group.label}>
            <div
              style={{
                padding: '10px 10px 6px',
                fontSize: 10.5,
                letterSpacing: '0.14em',
                color: 'var(--subtle)',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {group.label}
            </div>
            {group.items.map(item => (
              <NavLink key={item.id} to={item.to} end={item.to === '/'} style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '9px 10px',
                      borderRadius: 9,
                      background: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? '#fff' : 'var(--ink-2)',
                      fontWeight: isActive ? 700 : 600,
                      fontSize: 12.5,
                      cursor: 'pointer',
                      transition: 'background 120ms',
                    }}
                  >
                    <span style={{ display: 'inline-flex', width: 18, height: 18, color: isActive ? '#fff' : 'var(--muted)' }}>
                      {item.icon}
                    </span>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && (
                      <span style={item.badgeStyle ?? { display: 'inline-flex', padding: '1px 7px', fontSize: 10.5, fontWeight: 700, borderRadius: 5, background: isActive ? 'rgba(255,255,255,.22)' : 'var(--divider)', color: isActive ? '#fff' : 'var(--muted)' }}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User card */}
      <div style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#F59E0B,#E11D48)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12 }}>
          RH
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700 }}>Rizal Hakim</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Super Admin</div>
        </div>
        <button
          title="Keluar"
          style={{ width: 30, height: 30, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
