import { useNavigate } from 'react-router-dom';
import { IcSearch } from '../components/icons';
import { customers } from '../data/customers';

const summary = [
  { label: 'Total Pelanggan', value: '18.420', delta: '+286', deltaColor: 'var(--ok)' },
  { label: 'Pelanggan VIP', value: '1.248', delta: '+42', deltaColor: 'var(--ok)' },
  { label: 'Pelanggan Baru', value: '286', delta: '+12,7%', deltaColor: 'var(--ok)' },
  { label: 'Churn Rate', value: '2,4%', delta: '-0,3%', deltaColor: 'var(--ok)' },
];

const segments = ['Semua', 'VIP', 'Reguler', 'Baru'];

export default function Customers() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {summary.map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{s.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4 }}>{s.value}</div>
            <div style={{ fontSize: 11.5, marginTop: 4, color: s.deltaColor, fontWeight: 700 }}>{s.delta} <span style={{ color: 'var(--muted)', fontWeight: 500 }}>vs bulan lalu</span></div>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--divider)', display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 340 }}>
            <IcSearch width={14} height={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)' }} />
            <input placeholder="Cari nama, email, atau nomor HP…" style={{ width: '100%', height: 34, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 32px', fontSize: 12.5, outline: 'none' }} />
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: 2, padding: 2, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8 }}>
            {segments.map((s, i) => (
              <button key={s} style={{ padding: '4px 10px', borderRadius: 6, border: 0, background: i === 0 ? 'var(--surface)' : 'transparent', boxShadow: i === 0 ? 'var(--shadow-xs)' : 'none', fontSize: 11.5, fontWeight: i === 0 ? 700 : 600, color: i === 0 ? 'var(--ink)' : 'var(--muted)', cursor: 'pointer' }}>{s}</button>
            ))}
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)' }}>
              <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Pelanggan</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Kontak</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Kota</th>
              <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total Order</th>
              <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total Belanja</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Tier</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Terakhir Aktif</th>
              <th style={{ padding: '9px 20px' }} />
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id} style={{ borderTop: '1px solid var(--divider)' }}>
                <td style={{ padding: '10px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: c.avatar, color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>{c.initials}</div>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--ink)' }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>Member sejak {c.since}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ fontSize: 12 }}>{c.email}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{c.phone}</div>
                </td>
                <td style={{ padding: '10px 12px' }}>{c.city}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{c.orders}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{c.spend}</td>
                <td style={{ padding: '10px 12px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: c.tierBg, color: c.tierColor }}>{c.tier}</span>
                </td>
                <td style={{ padding: '10px 12px', color: 'var(--muted)', fontSize: 11.5 }}>{c.lastActive}</td>
                <td style={{ padding: '10px 20px', textAlign: 'right' }}>
                  <button onClick={() => navigate(`/customers/${c.id}`)} style={{ height: 26, padding: '0 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>Detail</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
