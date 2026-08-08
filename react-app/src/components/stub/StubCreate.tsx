import { useNavigate } from 'react-router-dom';
import { IcArrowLeft, IcCheck } from '../icons';
import type { StubModule } from '../../data/stubModules';

export default function StubCreate({ module }: { module: StubModule }) {
  const navigate = useNavigate();
  const { create } = module;

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate(`/${module.id}`)} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />Kembali ke {module.title}
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>Simpan sebagai Draf</button>
          <button onClick={() => navigate(`/${module.id}`)} style={{ height: 36, padding: '0 16px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcCheck width={13} height={13} strokeWidth={2.4} />{create.saveLabel}
          </button>
        </div>
      </div>

      <div style={{ background: 'var(--hero-gradient)', border: '1px solid var(--hero-border)', borderRadius: 14, padding: '18px 22px' }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', fontWeight: 800, textTransform: 'uppercase' }}>Form Baru</div>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 4 }}>{create.title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-2)', marginTop: 2, lineHeight: 1.55, maxWidth: 640 }}>{create.subtitle}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
          {create.sections.map(s => (
            <section key={s.title} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>{s.title}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{s.hint}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${s.columns ?? 1},1fr)`, gap: 14 }}>
                {s.fields.map(f => (
                  <div key={f.label} style={{ gridColumn: f.type === 'textarea' ? '1/-1' : undefined }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>
                      {f.label}
                      {f.required && <span style={{ color: 'var(--danger)' }}>*</span>}
                    </label>
                    {f.type === 'textarea' && (
                      <textarea defaultValue={f.value} placeholder={f.placeholder} style={{ width: '100%', minHeight: 80, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '10px 12px', fontFamily: 'inherit', fontSize: 13, lineHeight: 1.55, outline: 'none', resize: 'vertical' }} />
                    )}
                    {f.type === 'select' && (
                      <button style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                        <span>{f.value}</span>
                        <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}><polyline points="6 9 12 15 18 9" /></svg>
                      </button>
                    )}
                    {f.type === 'toggle' && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 9, background: 'var(--surface-2)' }}>
                        <span style={{ fontSize: 12.5, color: 'var(--ink-2)' }}>{f.value}</span>
                        <div style={{ width: 34, height: 20, borderRadius: 12, background: 'var(--accent)', position: 'relative' }}><div style={{ position: 'absolute', top: 2, left: 16, width: 16, height: 16, borderRadius: '50%', background: '#fff' }} /></div>
                      </div>
                    )}
                    {f.type === 'money' && (
                      <div style={{ position: 'relative' }}>
                        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 12.5, color: 'var(--muted)', fontWeight: 600 }}>{f.prefix ?? 'Rp'}</span>
                        <input defaultValue={f.value} placeholder={f.placeholder} style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 34px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 700, outline: 'none', textAlign: 'right' }} />
                      </div>
                    )}
                    {f.type === 'text' && (
                      <input defaultValue={f.value} placeholder={f.placeholder} style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: f.mono ? "'JetBrains Mono',monospace" : 'inherit', fontSize: 13, outline: 'none' }} />
                    )}
                    {f.hint && <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 5 }}>{f.hint}</div>}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Preview</div>
            <div style={{ padding: 14, borderRadius: 11, background: 'var(--hero-gradient)', border: '1px dashed var(--hero-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: create.previewThumb, color: '#fff', fontWeight: 800, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{create.previewTag}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{create.previewTitle}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>{create.previewCode}</div>
                </div>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>{create.previewText}</div>
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Checklist Publikasi</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {create.checklist.map(c => (
                <div key={c.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12 }}>
                  <div style={{ width: 18, height: 18, borderRadius: 5, background: c.done ? 'var(--ok-soft)' : 'var(--surface-2)', color: c.done ? 'var(--ok)' : 'var(--faint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                    <IcCheck width={10} height={10} strokeWidth={3} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: c.done ? 'var(--ink)' : 'var(--muted)' }}>{c.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1, lineHeight: 1.4 }}>{c.hint}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'linear-gradient(135deg,#F59E0B,#E11D48)', color: '#fff', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, opacity: 0.9, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Tips</div>
            <div style={{ fontSize: 12.5, marginTop: 6, lineHeight: 1.55 }}>{create.tip}</div>
          </section>
        </aside>
      </div>
    </main>
  );
}
