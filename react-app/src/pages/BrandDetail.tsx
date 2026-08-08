import { useNavigate, useParams } from 'react-router-dom';
import { IcArrowLeft, IcEdit } from '../components/icons';
import { brands } from '../data/categories';

const kpis = [
  { label: 'Produk Aktif', value: '42', delta: '+3 bulan ini', color: 'var(--ok)' },
  { label: 'Revenue 30h', value: 'Rp 68jt', delta: '+14,2%', color: 'var(--ok)' },
  { label: 'Rating Rata-rata', value: '4,8', delta: '312 ulasan', color: 'var(--ink-2)' },
  { label: 'Stok Kritis', value: '2', delta: 'perlu reorder', color: 'var(--danger)' },
];

const topProducts = [
  { tag: 'MTL', thumb: '#F59E0B', name: 'Motul 300V 5W-30', price: 'Rp 185.000', sold: 890, rank: 1 },
  { tag: 'MTL', thumb: '#2F6BEB', name: 'Motul 5100 4T 10W-40', price: 'Rp 128.000', sold: 612, rank: 2 },
  { tag: 'MTL', thumb: '#10B981', name: 'Motul 7100 4T 10W-50', price: 'Rp 215.000', sold: 384, rank: 3 },
  { tag: 'MTL', thumb: '#7C3AED', name: 'Motul Gear 300 75W-90', price: 'Rp 96.000', sold: 298, rank: 4 },
  { tag: 'MTL', thumb: '#DC2626', name: 'Motul Chain Lube', price: 'Rp 78.000', sold: 251, rank: 5 },
  { tag: 'MTL', thumb: '#0EA5E9', name: 'Motul Brake Fluid DOT4', price: 'Rp 62.000', sold: 187, rank: 6 },
];

const allProducts = [
  { tag: 'MTL', thumb: '#F59E0B', name: 'Motul 300V 5W-30', sku: 'MTL-300V-5W30', category: 'Oli Mesin', price: 'Rp 185.000', stock: 6, stockColor: 'var(--danger)', status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'MTL', thumb: '#2F6BEB', name: 'Motul 5100 4T 10W-40', sku: 'MTL-5100-10W40', category: 'Oli Mesin', price: 'Rp 128.000', stock: 247, stockColor: 'var(--ok)', status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'MTL', thumb: '#10B981', name: 'Motul 7100 4T 10W-50', sku: 'MTL-7100-10W50', category: 'Oli Mesin', price: 'Rp 215.000', stock: 34, stockColor: 'var(--ok)', status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'MTL', thumb: '#7C3AED', name: 'Motul Gear 300 75W-90', sku: 'MTL-GEAR300', category: 'Oli Gardan', price: 'Rp 96.000', stock: 18, stockColor: 'var(--warn)', status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)' },
  { tag: 'MTL', thumb: '#DC2626', name: 'Motul Chain Lube', sku: 'MTL-CHAINLUBE', category: 'Aksesoris', price: 'Rp 78.000', stock: 0, stockColor: 'var(--danger)', status: 'Habis', statusBg: 'var(--danger-soft)', statusColor: 'var(--danger)' },
];

const usedCategories = [
  { tag: 'OM', bg: 'var(--accent-soft)', color: 'var(--accent)', name: 'Oli Mesin', count: 28 },
  { tag: 'OG', bg: 'var(--ok-soft)', color: 'var(--ok)', name: 'Oli Gardan', count: 6 },
  { tag: 'OR', bg: 'var(--warn-soft)', color: 'var(--warn)', name: 'Oli Rem', count: 4 },
  { tag: 'AK', bg: 'var(--violet-soft)', color: 'var(--violet)', name: 'Aksesoris', count: 4 },
];

export default function BrandDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const brand = brands.find(b => b.id === id) ?? brands[0];

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/categories')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />Kembali ke Kategori & Brand
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>Non-aktifkan</button>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcEdit width={13} height={13} />Edit Brand
          </button>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0F1B2D,#1E293B)', borderRadius: 14, padding: '26px 28px', display: 'flex', gap: 24, alignItems: 'center', color: '#fff', overflow: 'hidden', position: 'relative', flexWrap: 'wrap' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 90% 20%, rgba(47,107,235,.4), transparent 55%)' }} />
        <div style={{ width: 96, height: 96, borderRadius: 20, background: brand.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 34, letterSpacing: '-0.02em', flexShrink: 0, position: 'relative', boxShadow: '0 12px 32px rgba(225,29,72,.4)' }}>{brand.mono}</div>
        <div style={{ flex: 1, position: 'relative', minWidth: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ padding: '3px 9px', borderRadius: 5, background: 'rgba(16,185,129,.2)', color: '#10B981', fontSize: 11, fontWeight: 700 }}>● Brand Aktif</span>
            <span style={{ padding: '3px 9px', borderRadius: 5, background: 'rgba(245,158,11,.18)', color: '#FCD34D', fontSize: 11, fontWeight: 700 }}>TOP SELLER</span>
            <span style={{ fontSize: 11.5, opacity: 0.75 }}>{brand.origin}</span>
          </div>
          <h2 style={{ margin: '8px 0 0', fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>{brand.name}</h2>
          <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4, maxWidth: 520, lineHeight: 1.55 }}>Produsen sparepart & pelumas terpercaya asal {brand.origin}, dipercaya oleh ribuan bengkel dan pengguna motor di Indonesia.</div>
        </div>
        <div style={{ display: 'flex', gap: 26, paddingLeft: 24, borderLeft: '1px solid rgba(255,255,255,.14)', position: 'relative' }}>
          <div><div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>Produk</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em' }}>{brand.count}</div></div>
          <div><div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>Revenue 30h</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em', color: '#6EE7B7' }}>Rp 68jt</div></div>
          <div><div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600 }}>Terjual</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em' }}>1.284</div></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
            {kpis.map(k => (
              <div key={k.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{k.label}</div>
                <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 2 }}>{k.value}</div>
                <div style={{ fontSize: 11, color: k.color, fontWeight: 700, marginTop: 2 }}>{k.delta}</div>
              </div>
            ))}
          </div>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Produk Terlaris</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Top {topProducts.length} produk {brand.name} bulan ini</div>
              </div>
              <a href="#" style={{ fontSize: 12.5, fontWeight: 700 }}>Lihat semua →</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, padding: 16 }}>
              {topProducts.map(p => (
                <div key={p.name} style={{ border: '1px solid var(--border)', borderRadius: 11, overflow: 'hidden', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
                  <div style={{ width: '100%', aspectRatio: '4/3', background: p.thumb, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 22, position: 'relative' }}>
                    {p.tag}
                    <span style={{ position: 'absolute', top: 8, left: 8, padding: '2px 8px', background: 'rgba(15,27,45,.55)', color: '#fff', fontSize: 10.5, fontWeight: 800, letterSpacing: '0.05em', borderRadius: 5, backdropFilter: 'blur(4px)' }}>#{p.rank}</span>
                  </div>
                  <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ fontWeight: 700, fontSize: 12.5, lineHeight: 1.35 }}>{p.name}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 800, color: 'var(--accent)' }}>{p.price}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{p.sold} terjual</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Semua Produk {brand.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{brand.count} produk aktif · 3 draf</div>
              </div>
              <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>+ Produk Baru</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)' }}>
                  <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Produk</th>
                  <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Kategori</th>
                  <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Harga</th>
                  <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Stok</th>
                  <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {allProducts.map(p => (
                  <tr key={p.sku} style={{ borderTop: '1px solid var(--divider)' }}>
                    <td style={{ padding: '10px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 7, background: p.thumb, color: '#fff', fontWeight: 700, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.tag}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 12.5 }}>{p.name}</div>
                          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{p.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '10px 12px', color: 'var(--ink-2)' }}>{p.category}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{p.price}</td>
                    <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: p.stockColor }}>{p.stock}</td>
                    <td style={{ padding: '10px 20px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: p.statusBg, color: p.statusColor }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        {/* RIGHT */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Info Brand</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Slug</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{brand.id}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Negara</span><span style={{ fontWeight: 700 }}>{brand.origin}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Distributor</span><span style={{ fontWeight: 700 }}>PT {brand.name} Asia</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--muted)' }}>Kontak</span><a href="#" style={{ fontWeight: 700, fontSize: 12 }}>{brand.id}.com</a></div>
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Kategori yang Digunakan</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {usedCategories.map(c => (
                <div key={c.tag} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', border: '1px solid var(--divider)', borderRadius: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: c.bg, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 10.5 }}>{c.tag}</div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{c.name}</span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: 800 }}>{c.count}</span>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--hero-gradient)', border: '1px dashed var(--hero-border)', borderRadius: 14, padding: '16px 18px' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 6 }}>Sertifikat Distributor</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>Berlaku hingga <b>31 Desember 2027</b>. Verifikasi ulang 3 bulan sebelum kedaluwarsa.</div>
            <button style={{ marginTop: 10, width: '100%', height: 32, borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--surface)', color: 'var(--accent)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Unduh Sertifikat</button>
          </section>
        </aside>
      </div>
    </main>
  );
}
