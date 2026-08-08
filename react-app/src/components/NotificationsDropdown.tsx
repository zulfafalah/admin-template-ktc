import { useState, useMemo } from 'react';
import type { NotifTab } from '../types';
import { notifications } from '../data/notifications';

interface Props {
  onClose: () => void;
}

export function NotificationsDropdown({ onClose }: Props) {
  const [tab, setTab] = useState<NotifTab>('all');

  const filtered = useMemo(
    () => notifications.filter(n => tab === 'all' || n.cat === tab),
    [tab],
  );

  const counts = {
    all: notifications.filter(n => n.unread).length,
    pesanan: notifications.filter(n => n.cat === 'pesanan' && n.unread).length,
    stok: notifications.filter(n => n.cat === 'stok' && n.unread).length,
    sistem: notifications.filter(n => n.cat === 'sistem' && n.unread).length,
  };

  const tabs: { id: NotifTab; label: string; count: number }[] = [
    { id: 'all', label: 'Semua', count: counts.all },
    { id: 'pesanan', label: 'Pesanan', count: counts.pesanan },
    { id: 'stok', label: 'Stok', count: counts.stok },
    { id: 'sistem', label: 'Sistem', count: counts.sistem },
  ];

  return (
    <>
      <div
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, zIndex: 40 }}
      />
      <div
        style={{
          position: 'absolute',
          top: 46,
          right: 0,
          zIndex: 50,
          width: 380,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          boxShadow: 'var(--shadow-lg)',
          animation: 'fadeIn 140ms ease-out',
        }}
      >
        <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>Notifikasi</div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{counts.all} belum dibaca</div>
          </div>
          <button style={{ all: 'unset', fontSize: 11.5, color: 'var(--accent)', fontWeight: 700, cursor: 'pointer' }}>
            Tandai semua terbaca
          </button>
        </div>

        {/* Tabs */}
        <div style={{ padding: '8px 12px 0', display: 'flex', gap: 2, borderBottom: '1px solid var(--divider)' }}>
          {tabs.map(t => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: '8px 12px',
                  border: 0,
                  background: 'transparent',
                  fontSize: 12,
                  fontWeight: active ? 700 : 600,
                  color: active ? 'var(--ink)' : 'var(--muted)',
                  borderBottom: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                  marginBottom: -1,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {t.label}
                {t.count > 0 && (
                  <span style={{ padding: '1px 6px', borderRadius: 5, background: active ? 'var(--accent-soft)' : 'var(--divider)', color: active ? 'var(--accent)' : 'var(--muted)', fontSize: 10.5, fontWeight: 800 }}>
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* List */}
        <div style={{ maxHeight: 440, overflow: 'auto' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '36px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Belum ada notifikasi</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 3 }}>
                Semua notifikasi kategori ini akan muncul di sini.
              </div>
            </div>
          ) : (
            filtered.map((n, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--divider)',
                  background: n.unread ? 'var(--surface-2)' : 'transparent',
                  cursor: 'pointer',
                }}
              >
                <div style={{ width: 36, height: 36, borderRadius: 9, background: n.iconBg, color: n.iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, color: 'var(--ink)', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: n.text }} />
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 4 }}>
                    <span style={{ fontSize: 10.5, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>{n.time}</span>
                    <span style={{ padding: '1px 6px', borderRadius: 4, background: n.tagBg, color: n.tagColor, fontSize: 10, fontWeight: 800, letterSpacing: '0.04em' }}>{n.tag}</span>
                  </div>
                </div>
                {n.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, marginTop: 14 }} />}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
