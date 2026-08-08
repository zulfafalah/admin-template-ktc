import { useNavigate } from 'react-router-dom';
import { IcSearch, IcDownload } from '../icons';
import type { StubModule } from '../../data/stubModules';

export default function StubList({ module }: { module: StubModule }) {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: 'var(--hero-gradient)', border: '1px solid var(--hero-border)', borderRadius: 14, padding: '26px 30px', display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 64, height: 64, borderRadius: 14, background: 'var(--surface)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>{module.icon}</div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', fontWeight: 800, textTransform: 'uppercase' }}>Modul</div>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 4 }}>{module.title}</div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.55, maxWidth: 680 }}>{module.desc}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            <IcDownload width={14} height={14} />Ekspor
          </button>
          <button onClick={() => navigate(`/${module.id}/new`)} style={{ height: 38, padding: '0 16px', borderRadius: 10, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)' }}>+ Baru</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {module.kpis.map(k => (
          <div key={k.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}>{k.label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>{k.value}</div>
            <div style={{ fontSize: 11.5, color: k.color, fontWeight: 700, marginTop: 2 }}>{k.hint}</div>
          </div>
        ))}
      </div>

      <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{module.tableTitle}</div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{module.tableHint}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ position: 'relative' }}>
              <IcSearch width={13} height={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)' }} />
              <input placeholder="Cari…" style={{ height: 32, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 10px 0 30px', fontSize: 12, outline: 'none', width: 200 }} />
            </div>
            <button style={{ height: 32, padding: '0 12px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Filter</button>
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)' }}>
              {module.cols.map(c => (
                <th key={c.label} style={{ textAlign: c.align, padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {module.rows.map((r, i) => (
              <tr key={i} style={{ borderTop: '1px solid var(--divider)' }}>
                <td style={{ padding: '12px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 8, background: r.thumb, color: '#fff', fontWeight: 800, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.tag}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 12.5 }}>{r.name}</div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{r.meta}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '12px 20px', color: 'var(--ink-2)' }}>{r.a}</td>
                <td style={{ padding: '12px 20px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{r.b}</td>
                <td style={{ padding: '12px 20px', textAlign: 'center' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: r.statusBg, color: r.statusColor }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{r.status}
                  </span>
                </td>
                <td style={{ padding: '12px 20px', textAlign: 'right' }}>
                  <button onClick={() => navigate(`/${module.id}/${i}`)} style={{ height: 28, padding: '0 10px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>Detail</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div style={{ background: 'var(--surface-2)', border: '1px dashed var(--border-strong)', borderRadius: 12, padding: '18px 22px', fontSize: 12.5, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)', flexShrink: 0 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
        <div>Modul <b style={{ color: 'var(--ink)' }}>{module.title}</b> ini menampilkan struktur awal — daftar data, filter, aksi CRUD, dan detail item. Konfigurasi lanjutan akan mengikuti pola halaman utama (Produk & Pesanan).</div>
      </div>
    </main>
  );
}
