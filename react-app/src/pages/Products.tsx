import { useNavigate } from 'react-router-dom';
import { IcSearch, IcDownload, IcUpload, IcPlus, IcChevronDown, IcStar, IcEdit, IcCopy, IcMoreH, IcChevronLeft, IcChevronRight } from '../components/icons';
import { products } from '../data/products';

const tabs = [
  { label: 'Semua', count: '2.847', active: true },
  { label: 'Aktif', count: '2.612', active: false },
  { label: 'Stok Kritis', count: '14', active: false },
  { label: 'Habis', count: '38', active: false },
  { label: 'Nonaktif', count: '183', active: false },
];

const filters = [
  { label: 'Kategori', value: 'Semua' },
  { label: 'Brand', value: 'Semua' },
  { label: 'Status', value: 'Semua' },
];

export default function Products() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Header + actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Kelola katalog sparepart motor Anda</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6 }}>
            <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>2.847 <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>produk</span></div>
            <span style={{ padding: '3px 9px', borderRadius: 6, background: 'var(--ok-soft)', color: 'var(--ok)', fontSize: 11.5, fontWeight: 700 }}>2.612 aktif</span>
            <span style={{ padding: '3px 9px', borderRadius: 6, background: 'var(--warn-soft)', color: 'var(--warn)', fontSize: 11.5, fontWeight: 700 }}>14 stok kritis</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <IcUpload width={14} height={14} />Impor CSV
          </button>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <IcDownload width={14} height={14} />Ekspor
          </button>
          <button onClick={() => navigate('/products/new')} style={{ height: 38, padding: '0 14px', borderRadius: 10, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)' }}>
            <IcPlus width={14} height={14} />Tambah Produk
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid var(--border)' }}>
        {tabs.map(t => (
          <button key={t.label} style={{ padding: '10px 14px', border: 0, borderBottom: t.active ? '2px solid var(--accent)' : '2px solid transparent', marginBottom: -1, background: 'transparent', fontSize: 12.5, fontWeight: t.active ? 700 : 600, color: t.active ? 'var(--ink)' : 'var(--muted)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span>{t.label}</span>
            <span style={{ fontSize: 11, fontWeight: 700, padding: '1px 6px', borderRadius: 5, background: t.active ? 'var(--accent-soft)' : 'var(--divider)', color: t.active ? 'var(--accent)' : 'var(--muted)' }}>{t.count}</span>
          </button>
        ))}
      </div>

      {/* Filters bar */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', boxShadow: 'var(--shadow-xs)' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 260 }}>
          <IcSearch width={14} height={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)' }} />
          <input placeholder="Cari nama produk, SKU, atau barcode…" style={{ width: '100%', height: 34, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 32px', fontFamily: 'inherit', fontSize: 12.5, outline: 'none' }} />
        </div>
        {filters.map(f => (
          <button key={f.label} style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <span style={{ color: 'var(--muted)', fontWeight: 500 }}>{f.label}</span>
            <span>{f.value}</span>
            <IcChevronDown width={12} height={12} style={{ color: 'var(--muted)' }} />
          </button>
        ))}
        <button style={{ height: 34, padding: '0 12px', borderRadius: 8, border: '1px dashed var(--border-strong)', background: 'transparent', color: 'var(--muted)', fontWeight: 600, fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
          <IcPlus width={12} height={12} />Filter lain
        </button>
      </div>

      {/* Product table */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, minWidth: 1180 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)' }}>
                <th style={{ textAlign: 'left', padding: '10px 16px', width: 34, borderBottom: '1px solid var(--border)' }}>
                  <input type="checkbox" style={{ width: 14, height: 14, accentColor: 'var(--accent)', cursor: 'pointer' }} />
                </th>
                {['Produk', 'Kategori / Brand'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
                <th style={{ textAlign: 'right', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>Harga</th>
                <th style={{ textAlign: 'center', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>Stok</th>
                <th style={{ textAlign: 'center', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>Terjual</th>
                <th style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>Rating</th>
                <th style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>Ditambahkan</th>
                <th style={{ textAlign: 'right', padding: '10px 16px', borderBottom: '1px solid var(--border)' }} />
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--divider)', cursor: 'pointer' }} onClick={() => navigate(`/products/${p.id}`)}>
                  <td style={{ padding: '10px 16px' }} onClick={e => e.stopPropagation()}>
                    <input type="checkbox" style={{ width: 14, height: 14, accentColor: 'var(--accent)', cursor: 'pointer' }} />
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 8, background: p.thumb.startsWith('--') ? `var(${p.thumb})` : p.thumb, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10.5, fontWeight: 700, letterSpacing: '-0.01em', border: '1px solid rgba(15,27,45,.06)' }}>{p.tag}</div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--accent)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 260 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace", marginTop: 1 }}>{p.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ fontSize: 12.5, color: 'var(--ink)', fontWeight: 600 }}>{p.category}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>{p.brand}</div>
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace" }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink)' }}>{p.price}</div>
                    {p.oldPrice && <div style={{ fontSize: 11, color: 'var(--subtle)', textDecoration: 'line-through', marginTop: 1 }}>{p.oldPrice}</div>}
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 800, color: p.stockColor }}>{p.stock}</div>
                      <div style={{ width: 52, height: 3, background: 'var(--divider)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: p.stockPct, height: '100%', background: p.stockColor, borderRadius: 2 }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, fontWeight: 700 }}>{p.sold}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <IcStar />
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, fontWeight: 700 }}>{p.rating}</span>
                      <span style={{ fontSize: 11, color: 'var(--muted)' }}>({p.reviews})</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: p.statusBg, color: p.statusColor }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{p.status}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px', color: 'var(--muted)', fontSize: 12 }}>{p.date}</td>
                  <td style={{ padding: '10px 16px', textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'inline-flex', gap: 2 }}>
                      <button title="Edit" onClick={() => navigate(`/products/${p.id}/edit`)} style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcEdit width={13} height={13} /></button>
                      <button title="Duplikat" style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcCopy width={13} height={13} /></button>
                      <button title="Menu" style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcMoreH width={13} height={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', borderTop: '1px solid var(--divider)', background: 'var(--surface-2)' }}>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Menampilkan <b style={{ color: 'var(--ink)' }}>1–10</b> dari <b style={{ color: 'var(--ink)' }}>2.847</b> produk</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
              Baris per halaman
              <button style={{ height: 26, padding: '0 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 700, fontSize: 12, color: 'var(--ink)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>10<IcChevronDown width={10} height={10} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <button style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcChevronLeft width={13} height={13} /></button>
              <button style={{ minWidth: 28, height: 28, padding: '0 8px', borderRadius: 7, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>1</button>
              <button style={{ minWidth: 28, height: 28, padding: '0 8px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>2</button>
              <button style={{ minWidth: 28, height: 28, padding: '0 8px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>3</button>
              <span style={{ color: 'var(--muted)', padding: '0 4px' }}>…</span>
              <button style={{ minWidth: 28, height: 28, padding: '0 8px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>285</button>
              <button style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcChevronRight width={13} height={13} /></button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
