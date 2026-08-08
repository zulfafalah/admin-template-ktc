import { useNavigate } from 'react-router-dom';
import { IcArrowLeft, IcCheck, IcSearch, IcTrash, IcPlus, IcUpload, IcTrendUp, IcCalendar } from '../components/icons';

const stockTypes = [
  { key: 'in', label: 'Stok Masuk', desc: 'Pembelian dari supplier', active: true, iconBg: 'var(--ok-soft)', iconColor: 'var(--ok)' },
  { key: 'out', label: 'Stok Keluar', desc: 'Retur ke supplier / rusak', active: false, iconBg: 'var(--danger-soft)', iconColor: 'var(--danger)' },
  { key: 'transfer', label: 'Transfer Gudang', desc: 'Pindah antar gudang', active: false, iconBg: 'var(--accent-soft)', iconColor: 'var(--accent)' },
  { key: 'opname', label: 'Stok Opname', desc: 'Penyesuaian hasil hitung fisik', active: false, iconBg: 'var(--warn-soft)', iconColor: 'var(--warn)' },
];

interface StockItem {
  tag: string;
  thumb: string;
  name: string;
  sku: string;
  current: number;
  qty: number;
  cost: string;
  subtotal: string;
  final: number;
}

const stockItems: StockItem[] = [
  { tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', sku: 'DID-VX3-428H', current: 8, qty: 40, cost: 'Rp 280.000', subtotal: 'Rp 11.200.000', final: 48 },
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sku: 'MTL-300V-5W30', current: 6, qty: 24, cost: 'Rp 145.000', subtotal: 'Rp 3.480.000', final: 30 },
  { tag: 'NGK', thumb: '#7C3AED', name: 'Busi NGK Iridium IX', sku: 'NGK-CPR8EAIX', current: 64, qty: 50, cost: 'Rp 62.000', subtotal: 'Rp 3.100.000', final: 114 },
  { tag: 'FCC', thumb: '#DC2626', name: 'Kampas Kopling FCC Racing', sku: 'FCC-RC-SET', current: 22, qty: 15, cost: 'Rp 190.000', subtotal: 'Rp 2.850.000', final: 37 },
];

const approvals = [
  { label: 'Purchasing', hint: 'Rina Amelia', tag: 'Disetujui', dotBg: 'var(--ok-soft)', dotColor: 'var(--ok)' },
  { label: 'Gudang', hint: 'Menunggu konfirmasi', tag: 'Pending', dotBg: 'var(--warn-soft)', dotColor: 'var(--warn)' },
  { label: 'Finance', hint: 'Belum diajukan', tag: 'Draf', dotBg: 'var(--surface-2)', dotColor: 'var(--muted)' },
];

const stockOpts = [
  { name: 'Update harga modal', desc: 'Timpa harga modal produk dengan harga di item ini', on: true },
  { name: 'Kirim notifikasi ke tim gudang', desc: 'Beritahu staf gudang saat mutasi disimpan', on: true },
  { name: 'Butuh approval Finance', desc: 'Mutasi > Rp 10 juta wajib disetujui Finance', on: false },
];

function Toggle({ on }: { on: boolean }) {
  return (
    <div style={{ width: 34, height: 20, borderRadius: 12, background: on ? 'var(--accent)' : 'var(--border-strong)', position: 'relative', cursor: 'pointer', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(15,27,45,.2)' }} />
    </div>
  );
}

export default function StockForm() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/inventory')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />
          Kembali ke Inventory
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => navigate('/inventory')} style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>Batal</button>
          <button onClick={() => navigate('/inventory')} style={{ height: 36, padding: '0 16px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcCheck width={13} height={13} strokeWidth={2.4} />Simpan Mutasi
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 18, alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Type selector */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>Tipe Mutasi Stok</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2, marginBottom: 14 }}>Pilih jenis pergerakan stok yang akan dicatat</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
              {stockTypes.map(t => (
                <label key={t.key} style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px', borderRadius: 10, border: `1px solid ${t.active ? 'var(--accent)' : 'var(--border)'}`, background: t.active ? 'var(--accent-soft)' : 'var(--surface)', cursor: 'pointer' }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: t.iconBg, color: t.iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IcTrendUp width={16} height={16} style={{ transform: t.key === 'out' ? 'rotate(180deg)' : undefined }} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: 12.5, fontWeight: 800, color: t.active ? 'var(--accent)' : 'var(--ink)' }}>{t.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2, lineHeight: 1.35 }}>{t.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Warehouse + date + reference */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 14 }}>Detail Mutasi</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Gudang Tujuan <span style={{ color: 'var(--danger)' }}>*</span></label>
                <button style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                    </span>
                    Gudang Utama · Karawang
                  </span>
                  <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}><polyline points="6 9 12 15 18 9" /></svg>
                </button>
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Tanggal Mutasi <span style={{ color: 'var(--danger)' }}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <IcCalendar width={14} height={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                  <input defaultValue="7 Aug 2026, 22:40" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px 0 34px', fontSize: 12.5, fontWeight: 600, outline: 'none' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Nomor Referensi</label>
                <input defaultValue="PO-2026-08-142" placeholder="PO / Invoice / Faktur" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: 'var(--ink)', fontWeight: 600, marginBottom: 6 }}>Supplier / Sumber</label>
                <button style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                  PT Sinar Sparepart Indonesia
                  <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}><polyline points="6 9 12 15 18 9" /></svg>
                </button>
              </div>
            </div>
          </section>

          {/* Items list */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' }}>Item</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Cari & tambahkan produk yang akan di-adjust</div>
              </div>
              <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <IcUpload width={12} height={12} />Impor CSV
              </button>
            </div>
            <div style={{ padding: '12px 22px', background: 'var(--surface-2)', borderBottom: '1px solid var(--divider)' }}>
              <div style={{ position: 'relative' }}>
                <IcSearch width={14} height={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)' }} />
                <input placeholder="Cari produk berdasarkan nama, SKU, atau scan barcode…" style={{ width: '100%', height: 38, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', padding: '0 12px 0 34px', fontSize: 13, outline: 'none' }} />
              </div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)' }}>
                  <th style={{ textAlign: 'left', padding: '9px 22px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Produk</th>
                  <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Stok Saat Ini</th>
                  <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Qty Masuk</th>
                  <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Harga Modal</th>
                  <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Subtotal</th>
                  <th style={{ textAlign: 'center', padding: '9px 22px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Stok Akhir</th>
                  <th style={{ padding: '9px 12px' }} />
                </tr>
              </thead>
              <tbody>
                {stockItems.map(s => (
                  <tr key={s.sku} style={{ borderTop: '1px solid var(--divider)' }}>
                    <td style={{ padding: '12px 22px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 7, background: s.thumb, color: '#fff', fontWeight: 700, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.tag}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 12.5 }}>{s.name}</div>
                          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{s.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", color: 'var(--muted)', fontWeight: 700 }}>{s.current}</td>
                    <td style={{ padding: '12px 12px', textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 7, overflow: 'hidden' }}>
                        <button style={{ width: 24, height: 30, border: 0, background: 'transparent', color: 'var(--muted)', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>−</button>
                        <input defaultValue={s.qty} style={{ width: 56, height: 30, border: 0, background: 'transparent', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 800, outline: 'none' }} />
                        <button style={{ width: 24, height: 30, border: 0, background: 'transparent', color: 'var(--muted)', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>+</button>
                      </div>
                    </td>
                    <td style={{ padding: '12px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, fontWeight: 700 }}>{s.cost}</td>
                    <td style={{ padding: '12px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, fontWeight: 800, color: 'var(--ink)' }}>{s.subtotal}</td>
                    <td style={{ padding: '12px 22px', textAlign: 'center' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 6, background: 'var(--ok-soft)', color: 'var(--ok)', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, fontWeight: 800 }}>
                        <IcTrendUp width={10} height={10} strokeWidth={2.6} />{s.final}
                      </span>
                    </td>
                    <td style={{ padding: '12px 12px', textAlign: 'right' }}>
                      <button style={{ width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)', background: 'transparent', color: 'var(--danger)', cursor: 'pointer' }}>
                        <IcTrash width={12} height={12} style={{ display: 'block', margin: 'auto' }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ borderTop: '2px solid var(--border)', background: 'var(--surface-2)' }}>
                  <td colSpan={4} style={{ padding: '12px 22px', textAlign: 'right', fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total {stockItems.length} item · {stockItems.reduce((s, i) => s + i.qty, 0)} qty</td>
                  <td style={{ padding: '12px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>Rp 20.630.000</td>
                  <td colSpan={2} />
                </tr>
              </tfoot>
            </table>
            <div style={{ padding: '14px 22px', borderTop: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button style={{ height: 34, padding: '0 14px', borderRadius: 9, border: '1px dashed var(--border-strong)', background: 'transparent', color: 'var(--accent)', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <IcPlus width={12} height={12} strokeWidth={2.4} />Tambah Item
              </button>
              <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Tekan <kbd style={{ padding: '1px 6px', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 4, fontFamily: "'JetBrains Mono',monospace", fontSize: 10.5 }}>/</kbd> untuk cepat mencari produk</div>
            </div>
          </section>

          {/* Notes */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 12 }}>Catatan</div>
            <textarea defaultValue="Pengiriman batch bulanan dari supplier utama. Faktur PO-2026-08-142 sudah diverifikasi oleh tim purchasing." style={{ width: '100%', minHeight: 80, borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '10px 12px', fontFamily: 'inherit', fontSize: 12.5, lineHeight: 1.5, outline: 'none', resize: 'vertical' }} />
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>Lampiran</div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 9, background: 'var(--surface-2)' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 7, background: 'var(--danger-soft)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 10 }}>PDF</div>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700 }}>Faktur-142.pdf</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>248 KB · 2 mnt lalu</div>
                  </div>
                  <button style={{ width: 24, height: 24, borderRadius: 5, border: 0, background: 'transparent', color: 'var(--muted)', cursor: 'pointer', marginLeft: 8 }}>×</button>
                </div>
                <button style={{ display: 'flex', alignItems: 'center', gap: 6, height: 48, padding: '0 14px', border: '1px dashed var(--border-strong)', borderRadius: 9, background: 'transparent', color: 'var(--muted)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer' }}>
                  <IcUpload width={14} height={14} />Upload file
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 82 }}>
          <section style={{ background: 'var(--hero-gradient)', border: '1px solid var(--hero-border)', borderRadius: 14, padding: '18px 20px' }}>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Ringkasan Mutasi</div>
            <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 6, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <IcTrendUp width={20} height={20} strokeWidth={2.4} />+186 unit
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>akan ditambahkan ke <b>4 SKU</b></div>
            <div style={{ height: 1, background: 'rgba(47,107,235,.14)', margin: '14px 0' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--ink-2)' }}>Nilai stok masuk</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800 }}>Rp 20.630.000</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--ink-2)' }}>Rata-rata modal/unit</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800 }}>Rp 110.900</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--ink-2)' }}>Estimasi nilai jual</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, color: 'var(--ok)' }}>Rp 28.410.000</span></div>
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Approval</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {approvals.map(a => (
                <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 7, background: a.dotBg, color: a.dotColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IcCheck width={13} height={13} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 12.5 }}>{a.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>{a.hint}</div>
                  </div>
                  <span style={{ fontSize: 10.5, color: a.dotColor, fontWeight: 700 }}>{a.tag}</span>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10 }}>Opsi Lanjutan</div>
            {stockOpts.map((o, i) => (
              <div key={o.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, padding: '10px 0', borderBottom: i < stockOpts.length - 1 ? '1px dashed var(--divider)' : undefined }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 12.5 }}>{o.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1, lineHeight: 1.35 }}>{o.desc}</div>
                </div>
                <Toggle on={o.on} />
              </div>
            ))}
          </section>
        </aside>
      </div>
    </main>
  );
}

