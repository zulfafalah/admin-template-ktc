import { useNavigate } from 'react-router-dom';
import { IcPlus, IcEdit, IcTrash, IcTag } from '../components/icons';
import { categoryTree, brands } from '../data/categories';

export default function Categories() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {/* Categories */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Kategori Produk</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{categoryTree.length} kategori · 4 tingkat kedalaman</div>
          </div>
          <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 12, display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
            <IcPlus width={12} height={12} strokeWidth={2.4} />Tambah
          </button>
        </div>
        <div style={{ padding: 8 }}>
          {categoryTree.map(c => (
            <div key={c.id} onClick={() => navigate(`/categories/${c.id}`)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '10px 12px', borderRadius: 9, cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
                <span style={{ width: 16, color: 'var(--muted)', textAlign: 'center' }}>›</span>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: c.bg, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <IcTag width={14} height={14} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{c.count} produk · slug: <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>{c.slug}</span></div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 2 }} onClick={e => e.stopPropagation()}>
                <button style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcEdit width={12} height={12} /></button>
                <button style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcTrash width={12} height={12} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Brand / Merek</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{brands.length} brand aktif</div>
          </div>
          <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 12, display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
            <IcPlus width={12} height={12} strokeWidth={2.4} />Tambah Brand
          </button>
        </div>
        <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
          {brands.map(b => (
            <div key={b.id} onClick={() => navigate(`/categories/brand/${b.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, border: '1px solid var(--border)', borderRadius: 10, cursor: 'pointer' }}>
              <div style={{ width: 38, height: 38, borderRadius: 8, background: b.bg, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12, letterSpacing: '-0.02em', flexShrink: 0 }}>{b.mono}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.name}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{b.count} produk · {b.origin}</div>
              </div>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: b.dot, flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
