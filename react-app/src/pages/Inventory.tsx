import { useNavigate } from 'react-router-dom';
import { IcBox, IcWarn, IcTrendUp, IcRefresh, IcCalendar } from '../components/icons';

const invSummary = [
  { icon: <IcBox width={16} height={16} />, bg: 'var(--accent-soft)', color: 'var(--accent)', label: 'Total SKU', value: '2.847', hint: 'di 3 gudang' },
  { icon: <IcTrendUp width={16} height={16} />, bg: 'var(--ok-soft)', color: 'var(--ok)', label: 'Nilai Stok', value: 'Rp 4,2 M', hint: 'harga modal' },
  { icon: <IcWarn width={16} height={16} />, bg: 'var(--warn-soft)', color: 'var(--warn)', label: 'Stok Menipis', value: '14', hint: 'di bawah minimum' },
  { icon: <IcRefresh width={16} height={16} />, bg: 'var(--danger-soft)', color: 'var(--danger)', label: 'Stok Habis', value: '38', hint: 'perlu reorder' },
];

interface InvRow {
  tag: string;
  thumb: string;
  name: string;
  sku: string;
  warehouse: string;
  physical: number;
  reserved: number;
  available: number;
  availColor: string;
  min: number;
  max: number;
  lastMove: string;
  lastDate: string;
}

const inventory: InvRow[] = [
  { tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', sku: 'DID-VX3-428H', warehouse: 'Gudang Utama · Karawang', physical: 12, reserved: 4, available: 8, availColor: 'var(--danger)', min: 20, max: 150, lastMove: 'Stok masuk +40', lastDate: '2 hari lalu' },
  { tag: 'MIC', thumb: '#10B981', name: 'Ban Michelin PS2 90/80-17', sku: 'MIC-PS2-9080', warehouse: 'Gudang Bandung', physical: 18, reserved: 6, available: 12, availColor: 'var(--warn)', min: 25, max: 120, lastMove: 'Penjualan -6', lastDate: '5 jam lalu' },
  { tag: 'BRM', thumb: '#E11D48', name: 'Kampas Rem Brembo SA Depan', sku: 'BRM-SA-FR', warehouse: 'Gudang Utama · Karawang', physical: 9, reserved: 5, available: 4, availColor: 'var(--danger)', min: 15, max: 80, lastMove: 'Penjualan -3', lastDate: '1 hari lalu' },
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sku: 'MTL-300V-5W30', warehouse: 'Gudang Surabaya', physical: 10, reserved: 4, available: 6, availColor: 'var(--danger)', min: 20, max: 100, lastMove: 'Stok masuk +24', lastDate: '4 hari lalu' },
  { tag: 'NGK', thumb: '#7C3AED', name: 'Busi NGK Iridium IX', sku: 'NGK-CPR8EAIX', warehouse: 'Gudang Utama · Karawang', physical: 78, reserved: 14, available: 64, availColor: 'var(--ok)', min: 30, max: 200, lastMove: 'Stok masuk +50', lastDate: '1 minggu lalu' },
  { tag: 'YSS', thumb: '#0EA5E9', name: 'Shockbreaker YSS G-Series', sku: 'YSS-GSR-RR', warehouse: 'Gudang Bandung', physical: 22, reserved: 4, available: 18, availColor: 'var(--ok)', min: 10, max: 60, lastMove: 'Penjualan -2', lastDate: '2 hari lalu' },
  { tag: 'AHM', thumb: '#F97316', name: 'Filter Udara AHM Racing', sku: 'AHM-FR-STD', warehouse: 'Gudang Surabaya', physical: 0, reserved: 0, available: 0, availColor: 'var(--danger)', min: 25, max: 150, lastMove: 'Stok habis', lastDate: '3 hari lalu' },
  { tag: 'FCC', thumb: '#DC2626', name: 'Kampas Kopling FCC Racing', sku: 'FCC-RC-SET', warehouse: 'Gudang Utama · Karawang', physical: 30, reserved: 8, available: 22, availColor: 'var(--ok)', min: 15, max: 90, lastMove: 'Stok masuk +15', lastDate: '6 hari lalu' },
];

export default function Inventory() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {invSummary.map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{s.label}</div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 8 }}>{s.value}</div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{s.hint}</div>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>Manajemen Stok</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Adjust stok, catat mutasi, dan kelola gudang</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <IcCalendar width={13} height={13} />Stok Opname
            </button>
            <button onClick={() => navigate('/inventory/adjust')} style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              +Adjust Stok
            </button>
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)' }}>
              <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Produk</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Gudang</th>
              <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Stok Fisik</th>
              <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Reserved</th>
              <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Tersedia</th>
              <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Min / Max</th>
              <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Mutasi Terakhir</th>
              <th style={{ textAlign: 'right', padding: '9px 20px' }} />
            </tr>
          </thead>
          <tbody>
            {inventory.map(i => (
              <tr key={i.sku} style={{ borderTop: '1px solid var(--divider)' }}>
                <td style={{ padding: '10px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 7, background: i.thumb, color: '#fff', fontWeight: 700, fontSize: 10.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i.tag}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 12.5 }}>{i.name}</div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{i.sku}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '10px 12px' }}>{i.warehouse}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{i.physical}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", color: 'var(--warn)', fontWeight: 700 }}>{i.reserved}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: i.availColor }}>{i.available}</td>
                <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: 'var(--muted)' }}>{i.min} / {i.max}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ fontSize: 12 }}>{i.lastMove}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{i.lastDate}</div>
                </td>
                <td style={{ padding: '10px 20px', textAlign: 'right' }}>
                  <button onClick={() => navigate('/inventory/adjust')} style={{ height: 28, padding: '0 10px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 12, fontWeight: 600, color: 'var(--ink)', cursor: 'pointer' }}>Adjust</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
