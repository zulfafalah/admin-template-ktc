import { useNavigate, useParams } from 'react-router-dom';
import { IcArrowLeft, IcDownload, IcPlus, IcEdit, IcSearch, IcTag } from '../components/icons';
import { categoryTree } from '../data/categories';

const subs = [
  { tag: 'OM', bg: 'var(--accent-soft)', color: 'var(--accent)', name: 'Oli Mesin', slug: 'oli-mesin', count: 96, revenue: 'Rp 42jt' },
  { tag: 'OG', bg: 'var(--ok-soft)', color: 'var(--ok)', name: 'Oli Gardan', slug: 'oli-gardan', count: 34, revenue: 'Rp 12jt' },
  { tag: 'OR', bg: 'var(--warn-soft)', color: 'var(--warn)', name: 'Oli Rem', slug: 'oli-rem', count: 28, revenue: 'Rp 15jt' },
  { tag: 'CO', bg: 'var(--violet-soft)', color: 'var(--violet)', name: 'Coolant', slug: 'coolant', count: 26, revenue: 'Rp 9jt' },
];

const catProducts = [
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sku: 'MTL-300V-5W30', brand: 'Motul', price: 'Rp 185.000', stock: 6, stockColor: 'var(--danger)', sold: 890, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'YML', thumb: '#10B981', name: 'Yamalube Sport Matic', sku: 'YML-SPM-10W40', brand: 'Yamalube', price: 'Rp 52.000', stock: 44, stockColor: 'var(--ok)', sold: 612, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'SHL', thumb: '#F59E0B', name: 'Shell Advance AX7', sku: 'SHL-AX7-10W40', brand: 'Shell', price: 'Rp 68.000', stock: 31, stockColor: 'var(--ok)', sold: 540, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'FDN', thumb: '#7C3AED', name: 'Federal Matic Platinum', sku: 'FDN-MP-10W30', brand: 'Federal', price: 'Rp 45.000', stock: 58, stockColor: 'var(--ok)', sold: 488, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'CST', thumb: '#0EA5E9', name: 'Castrol Power1 Ultimate', sku: 'CST-P1U-10W40', brand: 'Castrol', price: 'Rp 89.000', stock: 19, stockColor: 'var(--warn)', sold: 322, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'AHM', thumb: '#DC2626', name: 'AHM Oil MPX2', sku: 'AHM-MPX2-10W30', brand: 'AHM', price: 'Rp 41.000', stock: 0, stockColor: 'var(--danger)', sold: 275, status: 'Habis', statusBg: 'var(--danger-soft)', statusColor: 'var(--danger)' },
];

const brandContribution = [
  { mono: 'ML', bg: '#E11D48', name: 'Motul', value: 'Rp 28jt', pct: '36%' },
  { mono: 'SH', bg: '#F59E0B', name: 'Shell', value: 'Rp 18jt', pct: '23%' },
  { mono: 'YM', bg: '#10B981', name: 'Yamalube', value: 'Rp 14jt', pct: '18%' },
  { mono: 'CS', bg: '#0EA5E9', name: 'Castrol', value: 'Rp 10jt', pct: '13%' },
  { mono: 'FD', bg: '#7C3AED', name: 'Federal', value: 'Rp 8jt', pct: '10%' },
];

export default function CategoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const category = categoryTree.find(c => c.id === id) ?? categoryTree[0];

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/categories')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />Kembali ke Kategori & Brand
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcDownload width={13} height={13} />Ekspor CSV
          </button>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>+ Sub-kategori</button>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcEdit width={13} height={13} />Edit Kategori
          </button>
        </div>
      </div>

      {/* Header hero */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)', display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 76, height: 76, borderRadius: 16, background: 'linear-gradient(135deg,#2F6BEB,#0EA5E9)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <IcTag width={34} height={34} strokeWidth={1.5} />
        </div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Kategori Utama</div>
            <span style={{ padding: '2px 8px', borderRadius: 5, background: 'var(--ok-soft)', color: 'var(--ok)', fontSize: 11, fontWeight: 700 }}>Aktif</span>
          </div>
          <h2 style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em' }}>{category.name}</h2>
          <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 4 }}>Slug: <span style={{ fontFamily: "'JetBrains Mono',monospace", color: 'var(--ink-2)', fontWeight: 600 }}>{category.slug}</span> · <a href="#" style={{ fontWeight: 700 }}>ktc-racing.zulfafalah.my.id/kategori/{category.slug}</a></div>
        </div>
        <div style={{ display: 'flex', gap: 22, paddingLeft: 22, borderLeft: '1px dashed var(--divider)' }}>
          <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Total Produk</div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em' }}>{category.count}</div></div>
          <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Sub-kategori</div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em' }}>{subs.length}</div></div>
          <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Revenue 30h</div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em', color: 'var(--ok)' }}>Rp 78jt</div></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Sub-kategori</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{subs.length} sub-kategori · {category.count} produk</div>
              </div>
              <button style={{ height: 30, padding: '0 12px', borderRadius: 7, border: '1px dashed var(--border-strong)', background: 'transparent', color: 'var(--accent)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>+ Sub-kategori</button>
            </div>
            <div style={{ padding: '8px 12px 12px' }}>
              {subs.map(s => (
                <div key={s.slug} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 9 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11.5 }}>{s.tag}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{s.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>{s.slug}</div>
                  </div>
                  <div style={{ textAlign: 'right', paddingRight: 14 }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14, fontWeight: 800 }}>{s.count}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>produk</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 700, color: 'var(--ok)' }}>{s.revenue}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>30 hari</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Produk di Kategori Ini</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Menampilkan {catProducts.length} dari {category.count} produk</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                  <IcSearch width={13} height={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)' }} />
                  <input placeholder="Cari…" style={{ height: 30, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 10px 0 30px', fontSize: 12, outline: 'none', width: 180 }} />
                </div>
                <button style={{ height: 30, padding: '0 10px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Terlaris</button>
              </div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)' }}>
                  <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Produk</th>
                  <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Harga</th>
                  <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Stok</th>
                  <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Terjual</th>
                  <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {catProducts.map(p => (
                  <tr key={p.sku} style={{ borderTop: '1px solid var(--divider)' }}>
                    <td style={{ padding: '10px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 7, background: p.thumb, color: '#fff', fontWeight: 700, fontSize: 10.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.tag}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 12.5 }}>{p.name}</div>
                          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{p.sku} · {p.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{p.price}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: p.stockColor }}>{p.stock}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{p.sold}</td>
                    <td style={{ padding: '10px 20px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: p.statusBg, color: p.statusColor }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: '12px 20px', textAlign: 'center', borderTop: '1px solid var(--divider)' }}>
              <a href="#" style={{ fontSize: 12.5, fontWeight: 700 }}>Lihat semua {category.count} produk →</a>
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Detail Kategori</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Parent</span><span style={{ fontWeight: 700 }}>— (root)</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Kedalaman</span><span style={{ fontWeight: 700 }}>Level 1</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Urutan tampilan</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>#02</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Dibuat</span><span style={{ fontWeight: 700 }}>14 Jan 2024</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--muted)' }}>Diperbarui</span><span style={{ fontWeight: 700 }}>2 hari lalu</span></div>
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Kontribusi Brand</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {brandContribution.map(b => (
                <div key={b.mono}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 14, height: 14, borderRadius: 4, background: b.bg, color: '#fff', fontSize: 7.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{b.mono}</div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{b.name}</span>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, fontWeight: 700, color: 'var(--muted)' }}>{b.value}</span>
                  </div>
                  <div style={{ height: 5, background: 'var(--divider)', borderRadius: 3, overflow: 'hidden' }}><div style={{ width: b.pct, height: '100%', background: b.bg, borderRadius: 3 }} /></div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>SEO Kategori</div>
            <div style={{ fontSize: 11, color: '#137333', fontFamily: "'JetBrains Mono',monospace" }}>ktc-racing.zulfafalah.my.id › kategori › <b>{category.slug}</b></div>
            <div style={{ fontSize: 14, color: '#1a0dab', fontWeight: 600, marginTop: 4, letterSpacing: '-0.01em' }}>{category.name} Motor Original — KTC Racing</div>
            <div style={{ fontSize: 11.5, color: '#4d5156', lineHeight: 1.5, marginTop: 3 }}>Jual {category.name.toLowerCase()} motor original berbagai merek. Ready stock, harga bersaing.</div>
          </section>
        </aside>
      </div>
    </main>
  );
}
