import { useNavigate, useParams, Link } from 'react-router-dom';
import { IcArrowLeft, IcCopy, IcTrash, IcEdit, IcStar } from '../components/icons';
import { getProduct } from '../data/products';
import { TrendChart } from '../components/charts';

const gallery = [
  { tag: '01', bg: 'var(--accent)' },
  { tag: '02', bg: '#10B981' },
  { tag: '03', bg: '#F59E0B' },
  { tag: '04', bg: '#7C3AED' },
  { tag: '+3', bg: 'var(--surface-2)' },
];

const warehouses = [
  { name: 'Gudang Pusat Jakarta', location: 'Cakung, Jakarta Timur', qty: 168 },
  { name: 'Gudang Bandung', location: 'Gedebage, Bandung', qty: 54 },
  { name: 'Gudang Surabaya', location: 'Rungkut, Surabaya', qty: 25 },
];

const specs = [
  { label: 'Viskositas', value: '10W-40' },
  { label: 'Jenis', value: 'Full Synthetic' },
  { label: 'Kemasan', value: 'Botol 1 Liter' },
  { label: 'Standar', value: 'JASO MA2, API SN' },
  { label: 'Berat', value: '1,05 kg' },
  { label: 'Negara Asal', value: 'Prancis' },
];

const reviews = [
  { initials: 'RD', avatar: '#2F6BEB', name: 'Rendra Dwi', stars: 5, date: '2 hari lalu', text: 'Mesin jadi halus banget, oli premium yang worth it buat harian.' },
  { initials: 'AS', avatar: '#10B981', name: 'Anisa Salsabila', stars: 5, date: '5 hari lalu', text: 'Packing rapi, barang original, pengiriman cepat. Recommended seller!' },
  { initials: 'HP', avatar: '#F59E0B', name: 'Hendra Purnomo', stars: 4, date: '1 minggu lalu', text: 'Kualitas oke, harga sedikit lebih tinggi dari toko sebelah tapi sepadan.' },
];

const salesTrend = [8, 10, 9, 12, 14, 13, 15, 16, 14, 17, 18, 16, 19, 20, 18, 21, 22, 20, 23, 24, 22, 25, 26, 24, 27, 28, 26, 29, 30, 28].map(v => v * 15);
const salesTrendPrev = salesTrend.map(v => v * 0.8);

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProduct(id ?? '');

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Back + actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/products')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />
          Kembali ke daftar produk
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <IcCopy width={13} height={13} />Duplikat
          </button>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', color: 'var(--danger)' }}>
            <IcTrash width={13} height={13} />Arsipkan
          </button>
          <Link to={`/products/${id}/edit`} style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)' }}>
            <IcEdit width={13} height={13} />Edit Produk
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 18 }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Gallery */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18, boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ width: '100%', aspectRatio: '16/10', borderRadius: 12, background: product?.thumb.startsWith('--') ? `var(${product.thumb})` : product?.thumb ?? 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 34, letterSpacing: '-0.02em', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,.25), transparent 60%)' }} />
              <span style={{ position: 'relative' }}>{product?.tag ?? '?'}</span>
              <div style={{ position: 'absolute', top: 12, left: 14, padding: '5px 10px', background: 'rgba(15,27,45,.55)', color: '#fff', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em', borderRadius: 6, backdropFilter: 'blur(6px)' }}>FOTO UTAMA</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8, marginTop: 10 }}>
              {gallery.map(g => (
                <div key={g.tag} style={{ aspectRatio: '1', borderRadius: 8, background: g.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: g.tag.startsWith('+') ? 'var(--muted)' : '#fff', fontWeight: 700, fontSize: 11 }}>{g.tag}</div>
              ))}
            </div>
          </div>

          {/* Description tabs */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--divider)', padding: '0 18px' }}>
              {['Deskripsi', 'Spesifikasi', 'Kompatibilitas', 'SEO'].map((t, i) => (
                <button key={t} style={{ padding: '12px 14px', border: 0, background: 'transparent', fontSize: 13, fontWeight: i === 0 ? 700 : 600, color: i === 0 ? 'var(--ink)' : 'var(--muted)', borderBottom: i === 0 ? '2px solid var(--accent)' : '2px solid transparent', marginBottom: -1, cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
            <div style={{ padding: '18px 20px', fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-2)' }}>
              <p style={{ margin: '0 0 10px' }}>
                {product ? `${product.name} — sparepart pilihan dengan kualitas terjamin untuk performa motor yang optimal. Cocok untuk pemakaian harian maupun kebutuhan racing.` : 'Deskripsi produk tidak tersedia.'}
              </p>
              <ul style={{ paddingLeft: 18, margin: '8px 0 0', color: 'var(--ink-2)' }}>
                <li style={{ marginBottom: 4 }}>Material & komponen sesuai standar pabrikan, teruji tahan lama</li>
                <li style={{ marginBottom: 4 }}>Kompatibel dengan mayoritas motor 150–250cc di segmennya</li>
                <li style={{ marginBottom: 4 }}>Bergaransi resmi distributor 6 bulan</li>
                <li style={{ marginBottom: 4 }}>Stok tersedia di 3 gudang, pengiriman same-day untuk Jabodetabek</li>
              </ul>
            </div>
          </div>

          {/* Sales chart */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Performa Penjualan</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>30 hari terakhir</div>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Terjual</div><div style={{ fontSize: 17, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace" }}>{product?.sold ?? 0}</div></div>
                <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Revenue</div><div style={{ fontSize: 17, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", color: 'var(--ok)' }}>Rp 47,2jt</div></div>
                <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Konversi</div><div style={{ fontSize: 17, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace" }}>6,2%</div></div>
              </div>
            </div>
            <TrendChart current={salesTrend} previous={salesTrendPrev} height={140} />
          </div>

          {/* Reviews */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Ulasan Pelanggan</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <IcStar width={14} height={14} />
                    <span style={{ fontSize: 15, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace" }}>{product?.rating ?? '-'}</span>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>dari {product?.reviews ?? 0} ulasan</span>
                </div>
              </div>
              <a href="#" style={{ fontSize: 12.5, fontWeight: 700 }}>Lihat semua →</a>
            </div>
            <div style={{ padding: '6px 12px 12px' }}>
              {reviews.map(r => (
                <div key={r.name} style={{ padding: 12, borderBottom: '1px dashed var(--divider)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: r.avatar, color: '#fff', fontWeight: 700, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.initials}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 12.5 }}>{r.name}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                          <div style={{ display: 'flex', gap: 1 }}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <IcStar key={i} width={11} height={11} style={{ opacity: i < r.stars ? 1 : 0.25 }} />
                            ))}
                          </div>
                          <span style={{ fontSize: 11, color: 'var(--muted)' }}>· {r.date}</span>
                        </div>
                      </div>
                    </div>
                    <span style={{ padding: '2px 7px', borderRadius: 5, background: 'var(--ok-soft)', color: 'var(--ok)', fontSize: 10.5, fontWeight: 700 }}>Verified</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-2)', marginTop: 8, lineHeight: 1.55 }}>&quot;{r.text}&quot;</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: product?.statusBg ?? 'var(--ok-soft)', color: product?.statusColor ?? 'var(--ok)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />{product?.status ?? 'Aktif'}
              </span>
              <span style={{ fontSize: 11.5, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>SKU {product?.sku ?? '-'}</span>
            </div>
            <h2 style={{ margin: 0, fontSize: 20, letterSpacing: '-0.015em', fontWeight: 800, lineHeight: 1.25 }}>{product?.name ?? 'Produk tidak ditemukan'}</h2>
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11.5, padding: '3px 9px', borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--ink-2)', fontWeight: 600 }}>{product?.category ?? '-'}</span>
              <span style={{ fontSize: 11.5, padding: '3px 9px', borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--ink-2)', fontWeight: 600 }}>{product?.brand ?? '-'}</span>
              <span style={{ fontSize: 11.5, padding: '3px 9px', borderRadius: 6, background: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 700 }}>Best Seller</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16, paddingTop: 16, borderTop: '1px dashed var(--divider)' }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Harga Jual</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', color: 'var(--accent)' }}>{product?.price ?? '-'}</div>
                {product?.oldPrice && <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--subtle)', textDecoration: 'line-through', marginTop: 2 }}>{product.oldPrice}</div>}
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Harga Modal</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em' }}>Rp 92.400</div>
                <div style={{ fontSize: 11, color: 'var(--ok)', fontWeight: 700, marginTop: 2 }}>Margin 27,8%</div>
              </div>
            </div>
          </div>

          {/* Stock breakdown */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Stok</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Distribusi antar gudang</div>
              </div>
              <button style={{ height: 28, padding: '0 10px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 11.5, cursor: 'pointer' }}>Adjust</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>{product?.stock ?? 0}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>tersedia · <span style={{ color: 'var(--warn)', fontWeight: 700 }}>12</span> reserved · min. 20</div>
            </div>
            <div style={{ height: 8, background: 'var(--divider)', borderRadius: 4, overflow: 'hidden', marginTop: 10, display: 'flex' }}>
              <div style={{ flex: 1, background: 'var(--ok)' }} />
              <div style={{ width: '12%', background: 'var(--warn)' }} />
              <div style={{ width: '5%', background: 'var(--divider)' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
              {warehouses.map(w => (
                <div key={w.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', border: '1px solid var(--divider)', borderRadius: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>
                      <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                    </div>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 600 }}>{w.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{w.location}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14, fontWeight: 800 }}>{w.qty}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Spec table */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Spesifikasi</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {specs.map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px dashed var(--divider)', fontSize: 12.5 }}>
                  <span style={{ color: 'var(--muted)' }}>{s.label}</span>
                  <span style={{ fontWeight: 700, color: 'var(--ink)', textAlign: 'right' }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Meta */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px', boxShadow: 'var(--shadow-xs)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Info Lain</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 12 }}>
              <div><div style={{ color: 'var(--muted)', fontWeight: 600 }}>Ditambahkan</div><div style={{ fontWeight: 700, marginTop: 2 }}>12 Jul 2026</div></div>
              <div><div style={{ color: 'var(--muted)', fontWeight: 600 }}>Terakhir diperbarui</div><div style={{ fontWeight: 700, marginTop: 2 }}>2 hari lalu</div></div>
              <div><div style={{ color: 'var(--muted)', fontWeight: 600 }}>Total terjual</div><div style={{ fontWeight: 700, marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>1.428</div></div>
              <div><div style={{ color: 'var(--muted)', fontWeight: 600 }}>Dilihat</div><div style={{ fontWeight: 700, marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>24.812</div></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
