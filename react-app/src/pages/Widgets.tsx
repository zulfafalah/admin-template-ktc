import { IcCheck, IcStar } from '../components/icons';

function Toggle({ on }: { on: boolean }) {
  return (
    <div style={{ width: 34, height: 20, borderRadius: 12, background: on ? 'var(--accent)' : 'var(--border-strong)', position: 'relative', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(15,27,45,.2)' }} />
    </div>
  );
}

const nav = [
  { id: 'buttons', label: 'Buttons' },
  { id: 'badges', label: 'Badges & Pills' },
  { id: 'forms', label: 'Form Inputs' },
  { id: 'toggles', label: 'Toggles & Checkbox' },
  { id: 'cards', label: 'Cards & Alerts' },
  { id: 'tables', label: 'Table & Status' },
  { id: 'modal', label: 'Modal' },
  { id: 'tabs', label: 'Tabs & Segments' },
];

function SectionHeader({ title, hint, tag }: { title: string; hint: string; tag: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
      <div>
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.015em' }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>{hint}</div>
      </div>
      <span style={{ padding: '3px 9px', borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 11, fontWeight: 700, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>{tag}</span>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>{children}</div>
    </div>
  );
}

export default function Widgets() {
  return (
    <main style={{ padding: '24px 28px 40px', display: 'grid', gridTemplateColumns: '200px 1fr', gap: 20 }}>
      {/* Anchor nav */}
      <aside style={{ position: 'sticky', top: 82, alignSelf: 'start' }}>
        <div style={{ fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--subtle)', fontWeight: 700, textTransform: 'uppercase', padding: '6px 10px 8px' }}>Komponen</div>
        {nav.map(w => (
          <a key={w.id} href={`#${w.id}`} style={{ display: 'block', padding: '7px 10px', borderRadius: 8, fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', textDecoration: 'none' }}>{w.label}</a>
        ))}
      </aside>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
        {/* Intro */}
        <div style={{ background: 'var(--hero-gradient)', border: '1px solid var(--hero-border)', borderRadius: 14, padding: '22px 26px' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', fontWeight: 800, textTransform: 'uppercase' }}>Design System</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 6 }}>Widgets & Komponen KTC Admin</div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.55, maxWidth: 640 }}>Kumpulan komponen UI yang siap dipakai — konsisten dengan brand, ramah mata, dan optimal untuk kerja panjang. Copy langsung dari sini untuk halaman baru.</div>
        </div>

        {/* BUTTONS */}
        <section id="buttons" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Buttons" hint="5 variants × icon & loading states" tag=".btn-*" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Group label="Variants">
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 4px 10px rgba(47,107,235,.22)' }}>Primary</button>
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Secondary</button>
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid transparent', background: 'transparent', color: 'var(--accent)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Ghost</button>
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--ok)', background: 'var(--ok)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Success</button>
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--danger)', background: 'var(--danger)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Danger</button>
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px dashed var(--border-strong)', background: 'transparent', color: 'var(--muted)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Dashed</button>
            </Group>
            <Group label="Sizes">
              <button style={{ height: 30, padding: '0 12px', borderRadius: 7, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 11.5, cursor: 'pointer' }}>Small</button>
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Medium</button>
              <button style={{ height: 46, padding: '0 20px', borderRadius: 11, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Large</button>
            </Group>
            <Group label="Icon & loading">
              <button style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                <IcCheck width={14} height={14} strokeWidth={2.4} />Simpan
              </button>
              <button disabled style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', color: 'var(--muted)', fontWeight: 700, fontSize: 13, cursor: 'not-allowed', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 12, height: 12, borderRadius: '50%', border: '2px solid var(--faint)', borderTopColor: 'var(--muted)' }} />Memuat…
              </button>
              <button disabled style={{ height: 38, padding: '0 16px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', color: 'var(--faint)', fontWeight: 600, fontSize: 13, cursor: 'not-allowed' }}>Disabled</button>
            </Group>
          </div>
        </section>

        {/* BADGES & PILLS */}
        <section id="badges" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Badges & Pills" hint="Status, kategori, dan counter tags" tag=".badge-*" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Group label="Status pills">
              {[
                { label: 'Aktif', bg: 'var(--ok-soft)', color: 'var(--ok)' },
                { label: 'Menunggu', bg: 'var(--warn-soft)', color: 'var(--warn)' },
                { label: 'Dibatalkan', bg: 'var(--danger-soft)', color: 'var(--danger)' },
                { label: 'Diproses', bg: 'var(--accent-soft)', color: 'var(--accent)' },
                { label: 'Info', bg: 'var(--info-soft)', color: 'var(--info)' },
                { label: 'Baru', bg: 'var(--violet-soft)', color: 'var(--violet)' },
              ].map(b => (
                <span key={b.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: b.bg, color: b.color }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{b.label}
                </span>
              ))}
            </Group>
            <Group label="Counter badges">
              <span style={{ padding: '1px 7px', fontSize: 10.5, fontWeight: 700, borderRadius: 5, background: 'var(--danger-soft)', color: 'var(--danger)' }}>38</span>
              <span style={{ padding: '1px 6px', fontSize: 10.5, fontWeight: 800, borderRadius: 5, background: 'var(--accent-soft)', color: 'var(--accent)' }}>2.8k</span>
              <span style={{ padding: '1px 7px', fontSize: 10.5, fontWeight: 700, borderRadius: 5, background: 'var(--violet-soft)', color: 'var(--violet)' }}>NEW</span>
            </Group>
          </div>
        </section>

        {/* FORM INPUTS */}
        <section id="forms" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Form Inputs" hint="Text, select, textarea, money" tag=".input-*" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Text Input</label>
              <input placeholder="Placeholder…" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: 'inherit', fontSize: 13, outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Money Input</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 12.5, color: 'var(--muted)', fontWeight: 600 }}>Rp</span>
                <input defaultValue="128.000" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 34px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 700, outline: 'none', textAlign: 'right' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Select</label>
              <button style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                Pilih opsi
                <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}><polyline points="6 9 12 15 18 9" /></svg>
              </button>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Focused state</label>
              <input defaultValue="128.000" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--surface)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 800, color: 'var(--accent)', outline: 'none', boxShadow: '0 0 0 3px var(--accent-soft)' }} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Textarea</label>
              <textarea placeholder="Tulis catatan…" style={{ width: '100%', minHeight: 80, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '10px 12px', fontFamily: 'inherit', fontSize: 13, lineHeight: 1.55, outline: 'none', resize: 'vertical' }} />
            </div>
          </div>
        </section>

        {/* TOGGLES & CHECKBOX */}
        <section id="toggles" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Toggles & Checkbox" hint="Switch, checkbox, radio" tag=".toggle-*" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Group label="Toggle switch">
              <Toggle on={true} /><Toggle on={false} />
            </Group>
            <Group label="Checkbox & radio">
              <input type="checkbox" defaultChecked style={{ width: 16, height: 16, accentColor: 'var(--accent)', cursor: 'pointer' }} />
              <input type="checkbox" style={{ width: 16, height: 16, accentColor: 'var(--accent)', cursor: 'pointer' }} />
              <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--accent)', background: 'var(--surface)', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 2, background: 'var(--accent)', borderRadius: '50%' }} />
              </div>
              <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--border-strong)', background: 'var(--surface)' }} />
            </Group>
          </div>
        </section>

        {/* CARDS & ALERTS */}
        <section id="cards" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Cards & Alerts" hint="Info, warning, danger, success banners" tag=".alert-*" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ padding: '10px 12px', background: 'var(--info-soft)', border: '1px dashed #7DD3FC', borderRadius: 9, fontSize: 12.5, color: '#075985' }}>Info: gunakan alert ini untuk catatan netral.</div>
            <div style={{ padding: '10px 12px', background: 'var(--ok-soft)', border: '1px solid #A7F0C5', borderRadius: 9, fontSize: 12.5, color: '#047857' }}>Success: aksi berhasil dilakukan.</div>
            <div style={{ padding: '10px 12px', background: 'var(--warn-soft)', border: '1px solid #FCD34D', borderRadius: 9, fontSize: 12.5, color: '#78350F' }}>Warning: perlu perhatian sebelum lanjut.</div>
            <div style={{ padding: '10px 12px', background: 'var(--danger-soft)', border: '1px solid #FCA5A5', borderRadius: 9, fontSize: 12.5, color: '#991B1B' }}>Danger: aksi berisiko atau gagal.</div>
          </div>
        </section>

        {/* TABLE & STATUS */}
        <section id="tables" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ padding: '22px 24px 16px' }}>
            <SectionHeader title="Table & Status" hint="Baris data dengan rating, thumbnail, status" tag=".table-*" />
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)' }}>
                <th style={{ textAlign: 'left', padding: '9px 24px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Item</th>
                <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Rating</th>
                <th style={{ textAlign: 'left', padding: '9px 24px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderTop: '1px solid var(--divider)' }}>
                <td style={{ padding: '12px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent)', color: '#fff', fontWeight: 800, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>WD</div>
                    <div style={{ fontWeight: 700 }}>Contoh Baris Widget</div>
                  </div>
                </td>
                <td style={{ padding: '12px 12px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><IcStar /><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>4,8</span></div>
                </td>
                <td style={{ padding: '12px 24px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'var(--ok-soft)', color: 'var(--ok)' }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />Aktif
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* MODAL */}
        <section id="modal" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Modal" hint="Dialog konfirmasi dengan overlay" tag=".modal-*" />
          <div style={{ background: 'var(--surface-2)', borderRadius: 12, padding: 24, display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 340, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-lg)', padding: 22 }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>Hapus item ini?</div>
              <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 6, lineHeight: 1.5 }}>Tindakan ini tidak bisa dibatalkan. Item akan dihapus permanen dari sistem.</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 18, justifyContent: 'flex-end' }}>
                <button style={{ height: 34, padding: '0 14px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>Batal</button>
                <button style={{ height: 34, padding: '0 14px', borderRadius: 8, border: '1px solid var(--danger)', background: 'var(--danger)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}>Hapus</button>
              </div>
            </div>
          </div>
        </section>

        {/* TABS & SEGMENTS */}
        <section id="tabs" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)' }}>
          <SectionHeader title="Tabs & Segments" hint="Underline tabs & segmented control" tag=".tabs-*" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 2, borderBottom: '1px solid var(--border)' }}>
              {['Semua', 'Aktif', 'Draf'].map((t, i) => (
                <button key={t} style={{ padding: '10px 14px', border: 0, borderBottom: i === 0 ? '2px solid var(--accent)' : '2px solid transparent', marginBottom: -1, background: 'transparent', fontSize: 12.5, fontWeight: i === 0 ? 700 : 600, color: i === 0 ? 'var(--ink)' : 'var(--muted)', cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 2, padding: 2, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, width: 'fit-content' }}>
              {['7H', '30H', '90H'].map((t, i) => (
                <button key={t} style={{ padding: '5px 12px', borderRadius: 6, border: 0, background: i === 1 ? 'var(--surface)' : 'transparent', boxShadow: i === 1 ? 'var(--shadow-xs)' : 'none', fontSize: 11.5, fontWeight: i === 1 ? 700 : 600, color: i === 1 ? 'var(--ink)' : 'var(--muted)', cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
