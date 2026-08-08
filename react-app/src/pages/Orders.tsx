import { useNavigate } from 'react-router-dom';
import { IcSearch, IcCalendar, IcChevronDown, IcMoreV, IcCart, IcCheck, IcTruck, IcRefund, IcWarn } from '../components/icons';
import { orders } from '../data/orders';

const pipeline = [
  { label: 'Menunggu Bayar', count: 38, hint: 'perlu ditindaklanjuti', bg: 'var(--warn-soft)', border: 'rgba(245,158,11,.25)', color: 'var(--warn)', icon: <IcWarn width={13} height={13} /> },
  { label: 'Diproses', count: 96, hint: 'siap dikemas', bg: 'var(--accent-soft)', border: 'rgba(47,107,235,.2)', color: 'var(--accent)', icon: <IcCart width={13} height={13} /> },
  { label: 'Dikirim', count: 214, hint: 'dalam perjalanan', bg: 'var(--info-soft)', border: 'rgba(14,165,233,.25)', color: 'var(--info)', icon: <IcTruck width={13} height={13} /> },
  { label: 'Selesai', count: 892, hint: 'bulan ini', bg: 'var(--ok-soft)', border: 'rgba(16,185,129,.25)', color: 'var(--ok)', icon: <IcCheck width={13} height={13} /> },
  { label: 'Retur / Batal', count: 44, hint: 'butuh review', bg: 'var(--danger-soft)', border: 'rgba(225,29,72,.22)', color: 'var(--danger)', icon: <IcRefund width={13} height={13} /> },
];

export default function Orders() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Status pipeline */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 18px', boxShadow: 'var(--shadow-xs)' }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 12 }}>ALUR STATUS PESANAN</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
          {pipeline.map(p => (
            <div key={p.label} style={{ padding: '12px 14px', borderRadius: 10, background: p.bg, border: `1px solid ${p.border}`, position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--surface)', color: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.icon}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: p.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{p.label}</div>
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)' }}>{p.count}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{p.hint}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--divider)', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 260 }}>
            <IcSearch width={14} height={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)' }} />
            <input placeholder="Cari order ID, resi, atau nama pelanggan…" style={{ width: '100%', height: 34, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 32px', fontFamily: 'inherit', fontSize: 12.5, outline: 'none' }} />
          </div>
          <button style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <span style={{ color: 'var(--muted)' }}>Status:</span> Semua<IcChevronDown width={10} height={10} />
          </button>
          <button style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <span style={{ color: 'var(--muted)' }}>Kurir:</span> Semua<IcChevronDown width={10} height={10} />
          </button>
          <button style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <IcCalendar width={13} height={13} />30 hari terakhir
          </button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)' }}>
              <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', width: 36 }}><input type="checkbox" style={{ width: 14, height: 14, accentColor: 'var(--accent)' }} /></th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Order ID</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Pelanggan</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Item</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Pembayaran</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Kurir</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
              <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Waktu</th>
              <th style={{ padding: '9px 20px' }} />
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} style={{ borderTop: '1px solid var(--divider)', cursor: 'pointer' }} onClick={() => navigate(`/orders/${o.id.replace('#', '')}`)}>
                <td style={{ padding: '10px 20px' }} onClick={e => e.stopPropagation()}><input type="checkbox" style={{ width: 14, height: 14, accentColor: 'var(--accent)' }} /></td>
                <td style={{ padding: '10px 12px', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: 'var(--accent)' }}>{o.id}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ width: 26, height: 26, borderRadius: '50%', background: o.avatarBg, color: '#fff', fontSize: 10.5, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{o.initials}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{o.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.city}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ fontWeight: 600 }}>{o.itemName}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.itemCount}</div>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <div>{o.pay}</div>
                  <div style={{ fontSize: 11, color: o.payColor, fontWeight: 600 }}>{o.payStatus}</div>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ fontWeight: 600 }}>{o.courier}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{o.resi}</div>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: o.statusBg, color: o.statusColor }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{o.status}
                  </span>
                </td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{o.total}</td>
                <td style={{ padding: '10px 12px', color: 'var(--muted)', fontSize: 11.5 }}>{o.time}</td>
                <td style={{ padding: '10px 20px', textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                  <button style={{ width: 26, height: 26, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--muted)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IcMoreV width={12} height={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
