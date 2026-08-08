import { IcDownload } from '../components/icons';
import { BarChart } from '../components/charts';

const ranges = ['7 Hari', '30 Hari', '3 Bulan', '1 Tahun', 'Custom'];

const reportKpis = [
  { label: 'Total Revenue', value: 'Rp 342,8 jt', delta: '+18,4% vs periode lalu', color: 'var(--ok)' },
  { label: 'Total Pesanan', value: '1.284', delta: '+9,2% vs periode lalu', color: 'var(--ok)' },
  { label: 'Avg. Order Value', value: 'Rp 267rb', delta: '+3,1% vs periode lalu', color: 'var(--ok)' },
  { label: 'Refund Rate', value: '1,8%', delta: '-0,4% vs periode lalu', color: 'var(--ok)' },
];

const categoryRevenue = [
  { label: 'Oli', value: 96, display: 'Rp 96jt', color: '#2F6BEB' },
  { label: 'Ban', value: 74, display: 'Rp 74jt', color: '#10B981' },
  { label: 'Rem', value: 52, display: 'Rp 52jt', color: '#E11D48' },
  { label: 'Drive', value: 41, display: 'Rp 41jt', color: '#7C3AED' },
  { label: 'Listrik', value: 38, display: 'Rp 38jt', color: '#F59E0B' },
  { label: 'Suspensi', value: 24, display: 'Rp 24jt', color: '#0EA5E9' },
  { label: 'Aksesoris', value: 18, display: 'Rp 18jt', color: '#64748B' },
];

const topCities = [
  { name: 'Surabaya', value: '218 order', pct: '92%' },
  { name: 'Jakarta', value: '196 order', pct: '84%' },
  { name: 'Bandung', value: '164 order', pct: '70%' },
  { name: 'Yogyakarta', value: '112 order', pct: '48%' },
  { name: 'Semarang', value: '86 order', pct: '37%' },
  { name: 'Medan', value: '64 order', pct: '27%' },
];

export default function Reports() {
  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Filters */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', boxShadow: 'var(--shadow-xs)' }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginRight: 6 }}>RENTANG:</div>
        <div style={{ display: 'flex', gap: 2, padding: 2, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8 }}>
          {ranges.map((r, i) => (
            <button key={r} style={{ padding: '5px 12px', borderRadius: 6, border: 0, background: i === 1 ? 'var(--surface)' : 'transparent', boxShadow: i === 1 ? 'var(--shadow-xs)' : 'none', fontSize: 12, fontWeight: i === 1 ? 700 : 600, color: i === 1 ? 'var(--ink)' : 'var(--muted)', cursor: 'pointer' }}>{r}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <button style={{ height: 34, padding: '0 14px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
          <IcDownload width={13} height={13} />Ekspor PDF
        </button>
      </div>

      {/* Overview metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {reportKpis.map(r => (
          <div key={r.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{r.label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4 }}>{r.value}</div>
            <div style={{ fontSize: 11.5, color: r.color, fontWeight: 700, marginTop: 2 }}>{r.delta}</div>
          </div>
        ))}
      </div>

      {/* Two charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Revenue per Kategori</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Kontribusi 30 hari terakhir</div>
            </div>
          </div>
          <BarChart data={categoryRevenue} />
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Kota Pembeli Terbanyak</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {topCities.map(c => (
              <div key={c.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600 }}>{c.name}</span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", color: 'var(--muted)' }}>{c.value}</span>
                </div>
                <div style={{ height: 6, background: 'var(--divider)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: c.pct, height: '100%', background: 'linear-gradient(90deg,#2F6BEB,#0EA5E9)', borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
