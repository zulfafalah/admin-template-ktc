import { useNavigate } from 'react-router-dom';
import { IcArrowLeft, IcChevronRight } from '../icons';
import type { StubModule } from '../../data/stubModules';

export default function StubDetail({ module }: { module: StubModule }) {
  const navigate = useNavigate();
  const { detail } = module;

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate(`/${module.id}`)} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />Kembali ke {module.title}
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>{detail.secondaryAction}</button>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)' }}>{detail.primaryAction}</button>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)', display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 76, height: 76, borderRadius: 16, background: detail.thumb, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em', flexShrink: 0 }}>{detail.tag}</div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ padding: '2px 8px', borderRadius: 5, background: detail.statusBg, color: detail.statusColor, fontSize: 11, fontWeight: 700 }}>{detail.status}</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: 'var(--muted)' }}>{detail.code}</span>
          </div>
          <h2 style={{ margin: '6px 0 0', fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em' }}>{detail.title}</h2>
          <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 4, lineHeight: 1.55, maxWidth: 640 }}>{detail.subtitle}</div>
        </div>
        <div style={{ display: 'flex', gap: 22, paddingLeft: 22, borderLeft: '1px dashed var(--divider)' }}>
          {detail.headline.map(h => (
            <div key={h.label}>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{h.label}</div>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', fontFamily: "'JetBrains Mono',monospace", color: h.color }}>{h.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)' }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{detail.section1Title}</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{detail.section1Hint}</div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)' }}>
                  {detail.section1Cols.map(c => (
                    <th key={c.label} style={{ textAlign: c.align, padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {detail.section1Rows.map((r, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--divider)' }}>
                    <td style={{ padding: '11px 20px', fontWeight: 700, fontSize: 12.5 }}>{r.a}</td>
                    <td style={{ padding: '11px 20px', color: 'var(--ink-2)' }}>{r.b}</td>
                    <td style={{ padding: '11px 20px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: r.cColor }}>{r.c}</td>
                    <td style={{ padding: '11px 20px', textAlign: 'center' }}>
                      {r.d && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: r.dBg, color: r.dColor }}>{r.d}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 14 }}>{detail.section2Title}</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {detail.timeline.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px dashed var(--divider)' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.dot, marginTop: 6, flexShrink: 0, boxShadow: `0 0 0 3px ${t.halo}` }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700 }}>{t.label}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 1 }}>{t.hint}</div>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: 'var(--muted)', flexShrink: 0 }}>{t.time}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Ringkasan</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
              {detail.summary.map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}>
                  <span style={{ color: 'var(--muted)' }}>{s.label}</span>
                  <span style={{ fontWeight: 700, color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--hero-gradient)', border: '1px dashed var(--hero-border)', borderRadius: 14, padding: '16px 18px' }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Aksi Cepat</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
              {detail.actions.map(a => (
                <button key={a} style={{ all: 'unset', padding: '9px 12px', borderRadius: 9, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{a}</span>
                  <IcChevronRight width={12} height={12} style={{ color: 'var(--muted)' }} />
                </button>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10 }}>Metadata</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 11.5 }}>
              {detail.meta.map(m => (
                <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--muted)' }}>{m.label}</span>
                  <span style={{ fontWeight: 600 }}>{m.value}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
