import { useNavigate, useParams } from 'react-router-dom';
import { IcArrowLeft, IcCheck, IcInfo, IcStore } from '../components/icons';
import { getProduct } from '../data/products';

const editorBtns = [
  { label: 'B', weight: 800, italic: 'normal', deco: 'none' },
  { label: 'I', weight: 600, italic: 'italic', deco: 'none' },
  { label: 'U', weight: 600, italic: 'normal', deco: 'underline' },
  { label: '≡', weight: 600, italic: 'normal', deco: 'none' },
  { label: '•', weight: 600, italic: 'normal', deco: 'none' },
  { label: '🔗', weight: 600, italic: 'normal', deco: 'none' },
];

const media = [
  { tag: null, main: true, empty: false, bg: 'var(--accent)' },
  { tag: '02', main: false, empty: false, bg: '#10B981' },
  { tag: '03', main: false, empty: false, bg: '#F59E0B' },
  { tag: '04', main: false, empty: false, bg: '#7C3AED' },
  { tag: null, main: false, empty: true, bg: 'var(--surface-2)' },
];

const specRows = [
  { label: 'Viskositas', value: '10W-40' },
  { label: 'Jenis', value: 'Full Synthetic' },
  { label: 'Kemasan', value: 'Botol 1 Liter' },
  { label: 'Standar', value: 'JASO MA2, API SN' },
];

const compatTags = ['Honda PCX 160', 'Yamaha NMAX', 'Honda Vario 160', 'Yamaha Aerox'];

const statuses = [
  { name: 'Draf', desc: 'Belum tampil di storefront', checked: false },
  { name: 'Aktif', desc: 'Tampil & bisa dibeli pelanggan', checked: true },
  { name: 'Nonaktif', desc: 'Disembunyikan sementara', checked: false },
];

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const product = isEdit ? getProduct(id ?? '') : undefined;

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/products')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />
          Kembali ke daftar produk
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>Simpan sebagai Draf</button>
          <button onClick={() => navigate('/products')} style={{ height: 36, padding: '0 16px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcCheck width={13} height={13} strokeWidth={2.4} />
            {isEdit ? 'Simpan Perubahan' : 'Publikasikan Produk'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 18, alignItems: 'start' }}>
        {/* LEFT: form fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Basic info */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>Informasi Dasar</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Nama, SKU, dan deskripsi produk</div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>2 dari 3 wajib diisi</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Nama Produk <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input defaultValue={product?.name ?? ''} placeholder="Cth. Oli Motul 5100 4T 10W-40 1L" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: 'inherit', fontSize: 13, outline: 'none' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                  <span style={{ fontSize: 11, color: 'var(--muted)' }}>Judul akan ditampilkan sebagai <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>slug-produk</span></span>
                  <span style={{ fontSize: 11, color: 'var(--muted)' }}>{(product?.name ?? '').length} / 120</span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>SKU <span style={{ color: 'var(--danger)' }}>*</span></label>
                  <input defaultValue={product?.sku ?? ''} placeholder="MTL-5100-10W40" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Barcode</label>
                  <input defaultValue="8991234567890" placeholder="EAN-13" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, outline: 'none' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Deskripsi</label>
                <div style={{ border: '1px solid var(--border)', borderRadius: 9, background: 'var(--surface-2)', overflow: 'hidden' }}>
                  <div style={{ display: 'flex', gap: 2, padding: '6px 8px', borderBottom: '1px solid var(--divider)', background: 'var(--surface)' }}>
                    {editorBtns.map(b => (
                      <button key={b.label} style={{ width: 26, height: 24, borderRadius: 5, border: 0, background: 'transparent', color: 'var(--muted)', cursor: 'pointer', fontWeight: b.weight, fontStyle: b.italic as React.CSSProperties['fontStyle'], fontSize: 12, textDecoration: b.deco }}>{b.label}</button>
                    ))}
                  </div>
                  <textarea defaultValue="Oli mesin sintetik full performance untuk motor 4-tak, dirancang khusus untuk mesin dengan kompresi tinggi dan penggunaan harian intensif. Formulasi Ester Core® memberikan perlindungan maksimal terhadap gesekan dan panas." style={{ width: '100%', minHeight: 130, border: 0, background: 'transparent', padding: 12, fontFamily: 'inherit', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)', outline: 'none', resize: 'vertical' }} />
                </div>
              </div>
            </div>
          </section>

          {/* Media */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>Foto Produk</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Foto pertama akan jadi thumbnail utama. Maks 10 foto · 5 MB per foto.</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
              {media.map((m, i) => (
                <div key={i} style={{ aspectRatio: '1', borderRadius: 10, background: m.bg, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', border: m.empty ? '1px dashed var(--border-strong)' : undefined, cursor: 'pointer' }}>
                  {m.tag && <span style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>{m.tag}</span>}
                  {m.main && <span style={{ position: 'absolute', top: 6, left: 6, padding: '2px 6px', background: 'rgba(15,27,45,.55)', color: '#fff', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.05em', borderRadius: 4 }}>UTAMA</span>}
                  {m.empty && (
                    <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 11, lineHeight: 1.35 }}>
                      <span style={{ fontSize: 20, display: 'block', marginBottom: 2 }}>+</span>Tambah foto
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>Harga</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Harga modal hanya terlihat oleh Manager & Super Admin</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: 'var(--muted)' }}>
                Margin<span style={{ padding: '2px 8px', borderRadius: 5, background: 'var(--ok-soft)', color: 'var(--ok)', fontWeight: 800, fontFamily: "'JetBrains Mono',monospace" }}>27,8%</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Harga Modal</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 12.5, color: 'var(--muted)', fontWeight: 600 }}>Rp</span>
                  <input defaultValue="92.400" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 32px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 700, outline: 'none', textAlign: 'right' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Harga Jual <span style={{ color: 'var(--danger)' }}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 12.5, color: 'var(--muted)', fontWeight: 600 }}>Rp</span>
                  <input defaultValue="128.000" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--surface)', padding: '0 12px 0 32px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 800, color: 'var(--accent)', outline: 'none', textAlign: 'right', boxShadow: '0 0 0 3px var(--accent-soft)' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Harga Coret</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 12.5, color: 'var(--muted)', fontWeight: 600 }}>Rp</span>
                  <input defaultValue="145.000" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 32px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 700, outline: 'none', textAlign: 'right' }} />
                </div>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: '10px 12px', background: 'var(--info-soft)', border: '1px dashed #7DD3FC', borderRadius: 9, display: 'flex', alignItems: 'center', gap: 10 }}>
              <IcInfo width={16} height={16} style={{ color: '#0284C7', flexShrink: 0 }} />
              <div style={{ fontSize: 12, color: '#075985', lineHeight: 1.4 }}>Diskon terlihat sebesar <b>11,7%</b> di storefront. Pastikan harga coret ≥ harga jual.</div>
            </div>
          </section>

          {/* Inventory */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 14 }}>Inventory</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
              {[
                { label: 'Stok Awal', value: String(product?.stock ?? 247) },
                { label: 'Min. Stok', value: '20' },
                { label: 'Max. Stok', value: '300' },
                { label: 'Berat (gram)', value: '1.100' },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>{f.label}</label>
                  <input defaultValue={f.value} style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 700, outline: 'none', textAlign: 'right' }} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: '12px 14px', border: '1px solid var(--divider)', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>Track stok otomatis</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Kurangi stok saat pesanan dibayar, kembalikan saat retur</div>
              </div>
              <div style={{ width: 34, height: 20, borderRadius: 12, background: 'var(--accent)', position: 'relative', cursor: 'pointer' }}>
                <div style={{ position: 'absolute', top: 2, left: 16, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(15,27,45,.2)' }} />
              </div>
            </div>
          </section>

          {/* Specs / Variants */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>Spesifikasi & Kompatibilitas</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Bantu pelanggan memastikan kecocokan dengan motornya</div>
              </div>
              <button style={{ height: 30, padding: '0 12px', borderRadius: 8, border: '1px dashed var(--border-strong)', background: 'transparent', color: 'var(--accent)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>+ Baris</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {specRows.map((s, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 1fr 32px', gap: 10, alignItems: 'center' }}>
                  <input defaultValue={s.label} style={{ height: 34, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 10px', fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', outline: 'none' }} />
                  <input defaultValue={s.value} style={{ height: 34, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 10px', fontSize: 12.5, outline: 'none' }} />
                  <button style={{ width: 32, height: 32, borderRadius: 7, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}>×</button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Motor Kompatibel</label>
              <div style={{ minHeight: 44, border: '1px solid var(--border)', borderRadius: 9, background: 'var(--surface-2)', padding: 8, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                {compatTags.map(t => (
                  <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>{t}<span style={{ color: 'var(--accent)', cursor: 'pointer', fontSize: 14, lineHeight: 1 }}>×</span></span>
                ))}
                <input placeholder="Ketik lalu Enter…" style={{ flex: 1, minWidth: 120, height: 26, border: 0, background: 'transparent', padding: '0 6px', fontFamily: 'inherit', fontSize: 12.5, outline: 'none' }} />
              </div>
            </div>
          </section>

          {/* SEO */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>SEO & URL</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Tampilan produk di hasil pencarian Google</div>
            </div>
            <div style={{ padding: 14, border: '1px solid var(--divider)', borderRadius: 10, background: 'var(--surface-2)', marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: '#137333', fontFamily: "'JetBrains Mono',monospace" }}>ktc-racing.zulfafalah.my.id › produk › <b>oli-motul-5100-4t-10w-40</b></div>
              <div style={{ fontSize: 17, color: '#1a0dab', fontWeight: 600, marginTop: 4, letterSpacing: '-0.01em' }}>Oli Motul 5100 4T 10W-40 1L — KTC Racing</div>
              <div style={{ fontSize: 12.5, color: '#4d5156', lineHeight: 1.5, marginTop: 3 }}>Oli mesin sintetik full performance untuk motor 4-tak. Formula Ester Core® dengan perlindungan optimal, kompatibel JASO MA2. Ready stock, garansi asli.</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Meta Title</label>
                <input defaultValue="Oli Motul 5100 4T 10W-40 1L — KTC Racing" style={{ width: '100%', height: 36, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontSize: 12.5, outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Meta Description</label>
                <textarea defaultValue="Oli mesin sintetik full performance untuk motor 4-tak. Formula Ester Core® dengan perlindungan optimal, kompatibel JASO MA2. Ready stock, garansi asli." style={{ width: '100%', minHeight: 70, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '10px 12px', fontFamily: 'inherit', fontSize: 12.5, lineHeight: 1.5, outline: 'none', resize: 'vertical' }} />
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT: sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 82 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Status Produk</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {statuses.map(s => (
                <label key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 9, border: `1px solid ${s.checked ? 'var(--accent)' : 'var(--border)'}`, background: s.checked ? 'var(--accent-soft)' : 'transparent', cursor: 'pointer' }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${s.checked ? 'var(--accent)' : 'var(--border-strong)'}`, background: 'var(--surface)', flexShrink: 0, position: 'relative' }}>
                    {s.checked && <div style={{ position: 'absolute', inset: 2, background: 'var(--accent)', borderRadius: '50%' }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 12.5 }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>{s.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Organisasi</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Kategori <span style={{ color: 'var(--danger)' }}>*</span></label>
                <button style={{ width: '100%', height: 36, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                  {product?.category ?? 'Oli & Pelumas'} › Oli Mesin
                  <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}><polyline points="6 9 12 15 18 9" /></svg>
                </button>
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Brand <span style={{ color: 'var(--danger)' }}>*</span></label>
                <button style={{ width: '100%', height: 36, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ width: 18, height: 18, borderRadius: 5, background: 'linear-gradient(135deg,#E11D48,#7C3AED)', color: '#fff', fontSize: 9, fontWeight: 800, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>ML</span>{product?.brand ?? 'Motul'}</span>
                  <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}><polyline points="6 9 12 15 18 9" /></svg>
                </button>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Tag Produk</label>
                <div style={{ minHeight: 36, border: '1px solid var(--border)', borderRadius: 9, background: 'var(--surface-2)', padding: 5, display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', background: 'var(--warn-soft)', color: 'var(--warn)', borderRadius: 5, fontSize: 11, fontWeight: 700 }}>Best Seller ×</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', background: 'var(--info-soft)', color: 'var(--info)', borderRadius: 5, fontSize: 11, fontWeight: 700 }}>Racing ×</span>
                  <input placeholder="+ tag" style={{ flex: 1, minWidth: 70, height: 22, border: 0, background: 'transparent', fontSize: 11.5, outline: 'none' }} />
                </div>
              </div>
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Pengiriman</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'Panjang', value: '12 cm' },
                { label: 'Lebar', value: '8 cm' },
                { label: 'Tinggi', value: '22 cm' },
                { label: 'Berat', value: '1.100 g' },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 4 }}>{f.label}</label>
                  <input defaultValue={f.value} style={{ width: '100%', height: 32, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 10px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, outline: 'none' }} />
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--hero-gradient)', border: '1px dashed var(--hero-border)', borderRadius: 14, padding: '16px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--surface)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IcStore width={15} height={15} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Preview di Storefront</div>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.45 }}>Lihat bagaimana produk ini muncul di halaman customer sebelum di-publish.</div>
            <button style={{ marginTop: 10, width: '100%', height: 34, borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--surface)', color: 'var(--accent)', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}>Buka Preview →</button>
          </section>
        </aside>
      </div>
    </main>
  );
}
