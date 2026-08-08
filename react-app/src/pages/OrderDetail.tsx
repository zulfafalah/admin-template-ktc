import { useNavigate, useParams } from 'react-router-dom';
import { IcArrowLeft, IcDownload, IcTruck, IcCheck, IcCart, IcBox } from '../components/icons';
import { orders } from '../data/orders';

const timeline = [
  { label: 'Dibuat', time: '08:38', dotBg: 'var(--ok)', dotColor: '#fff', dotBorder: 'var(--ok)', textColor: 'var(--ink)', done: true, icon: <IcCheck width={13} height={13} /> },
  { label: 'Dibayar', time: '08:42', dotBg: 'var(--ok)', dotColor: '#fff', dotBorder: 'var(--ok)', textColor: 'var(--ink)', done: true, icon: <IcCheck width={13} height={13} /> },
  { label: 'Diproses', time: '09:15', dotBg: 'var(--ok)', dotColor: '#fff', dotBorder: 'var(--ok)', textColor: 'var(--ink)', done: true, icon: <IcBox width={13} height={13} /> },
  { label: 'Dikirim', time: '14:22', dotBg: 'var(--accent)', dotColor: '#fff', dotBorder: 'var(--accent)', textColor: 'var(--ink)', done: true, icon: <IcTruck width={13} height={13} /> },
  { label: 'Selesai', time: '—', dotBg: 'var(--surface-2)', dotColor: 'var(--faint)', dotBorder: 'var(--border-strong)', textColor: 'var(--muted)', done: false, icon: <IcCart width={13} height={13} /> },
];

const items = [
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sku: 'MTL-300V-5W30', variant: '1 Liter', price: 'Rp 850.000', qty: 2, subtotal: 'Rp 1.700.000' },
  { tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', sku: 'DID-VX3-428H', variant: '428H-118L', price: 'Rp 420.000', qty: 1, subtotal: 'Rp 420.000' },
  { tag: 'NGK', thumb: '#7C3AED', name: 'Busi NGK Iridium IX', sku: 'NGK-CPR8EAIX', variant: 'Standar', price: 'Rp 98.000', qty: 4, subtotal: 'Rp 392.000' },
  { tag: 'BRM', thumb: '#E11D48', name: 'Kampas Rem Brembo SA', sku: 'BRM-SA-FR', variant: 'Depan', price: 'Rp 208.000', qty: 1, subtotal: 'Rp 208.000' },
];

const tracking = [
  { label: 'Paket diterima kurir', location: 'Hub Surabaya', time: '5 Agu, 14:22', dot: 'var(--accent)', halo: 'var(--accent-soft)' },
  { label: 'Diproses di gudang', location: 'Gudang Utama Karawang', time: '5 Agu, 09:15', dot: 'var(--ok)', halo: 'var(--ok-soft)' },
  { label: 'Pembayaran diterima', location: 'VA BCA', time: '5 Agu, 08:42', dot: 'var(--ok)', halo: 'var(--ok-soft)' },
  { label: 'Pesanan dibuat', location: 'ktc-racing.zulfafalah.my.id', time: '5 Agu, 08:38', dot: 'var(--ok)', halo: 'var(--ok-soft)' },
];

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orders.find(o => o.id === `#${id}`) ?? orders[0];

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/orders')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <IcArrowLeft width={15} height={15} />Kembali ke Pesanan
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcDownload width={13} height={13} />Cetak Invoice
          </button>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer', color: 'var(--danger)' }}>Batalkan</button>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcTruck width={13} height={13} />Kirim Pesanan
          </button>
        </div>
      </div>

      {/* Header */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', fontFamily: "'JetBrains Mono',monospace" }}>{order.id}</div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 6, fontSize: 11.5, fontWeight: 700, background: order.statusBg, color: order.statusColor }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />{order.status}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 6, fontSize: 11.5, fontWeight: 700, background: 'var(--ok-soft)', color: 'var(--ok)' }}>Terbayar</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 6 }}>Dibuat {order.time} WIB · via <b style={{ color: 'var(--ink-2)' }}>ktc-racing.zulfafalah.my.id</b> · Estimasi tiba <b style={{ color: 'var(--ink)' }}>7 Agu 2026</b></div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}>Total Pesanan</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>{order.total}</div>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px dashed var(--divider)' }}>
          <div style={{ display: 'flex', gap: 0, alignItems: 'stretch' }}>
            {timeline.map((t, i) => (
              <div key={t.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
                {i > 0 && <div style={{ position: 'absolute', top: 14, left: 'calc(-50% + 14px)', right: 'calc(50% + 14px)', height: 2, background: timeline[i - 1].done ? 'var(--ok)' : 'var(--border)' }} />}
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: t.dotBg, color: t.dotColor, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, border: `2px solid ${t.dotBorder}` }}>{t.icon}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: t.textColor, marginTop: 8 }}>{t.label}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>{t.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 18, alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Items */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>Item Pesanan ({items.length})</div>
              <button style={{ height: 28, padding: '0 10px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>+ Tambah Item</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)' }}>
                  <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Produk</th>
                  <th style={{ textAlign: 'right', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Harga</th>
                  <th style={{ textAlign: 'center', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Qty</th>
                  <th style={{ textAlign: 'right', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.map(it => (
                  <tr key={it.sku} style={{ borderTop: '1px solid var(--divider)' }}>
                    <td style={{ padding: '12px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 8, background: it.thumb, color: '#fff', fontWeight: 700, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{it.tag}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 12.5 }}>{it.name}</div>
                          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)' }}>{it.sku} · {it.variant}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{it.price}</td>
                    <td style={{ padding: '12px 12px', textAlign: 'center', fontFamily: "'JetBrains Mono',monospace", fontWeight: 800 }}>×{it.qty}</td>
                    <td style={{ padding: '12px 20px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 800 }}>{it.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: '14px 20px', background: 'var(--surface-2)', borderTop: '1px solid var(--divider)', display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--muted)' }}>Subtotal ({items.length} item)</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>Rp 2.720.000</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--muted)' }}>Diskon voucher (KTC-RACE)</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: 'var(--danger)' }}>− Rp 100.000</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--muted)' }}>Ongkir (J&T Express)</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>Rp 42.000</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><span style={{ color: 'var(--muted)' }}>Asuransi pengiriman</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>Rp 8.000</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px dashed var(--border)', alignItems: 'baseline' }}>
                  <span style={{ fontSize: 13, fontWeight: 800 }}>Total</span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 18, fontWeight: 800, letterSpacing: '-0.015em', color: 'var(--accent)' }}>{order.total}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Shipping */}
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Pengiriman</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{order.courier} · Regular</div>
              </div>
              <a href="#" style={{ fontSize: 12.5, fontWeight: 700 }}>Lacak Live →</a>
            </div>
            <div style={{ padding: '18px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IcTruck width={13} height={13} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Nomor Resi</div>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 16, fontWeight: 800, color: 'var(--accent)' }}>{order.resi}</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Diterima kurir · {order.time}</div>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 4 }}>Alamat Pengiriman</div>
                <div style={{ fontSize: 12.5, fontWeight: 700 }}>{order.name} · +62 812-3421-8802</div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5, marginTop: 2 }}>Jl. Rungkut Industri Blok 8 No. 42, Kec. Rungkut, Kota {order.city}, 60293</div>
              </div>
            </div>
            <div style={{ borderTop: '1px dashed var(--divider)', padding: '14px 20px' }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Perjalanan Paket</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {tracking.map(t => (
                  <div key={t.label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.dot, marginTop: 5, flexShrink: 0, boxShadow: `0 0 0 3px ${t.halo}` }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 700 }}>{t.label}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{t.location}</div>
                    </div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: 'var(--muted)' }}>{t.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Pelanggan</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#2F6BEB)', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{order.initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{order.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 7px', borderRadius: 5, background: 'var(--warn-soft)', color: 'var(--warn)', fontWeight: 700 }}>VIP</span>
                  <span style={{ marginLeft: 5 }}>· 42 order</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Email</span><span style={{ fontWeight: 600 }}>{order.name.toLowerCase().split(' ')[0]}@gmail.com</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed var(--divider)' }}><span style={{ color: 'var(--muted)' }}>Telepon</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>+62 812-3421-8802</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}><span style={{ color: 'var(--muted)' }}>Total belanja</span><span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800 }}>Rp 12.480.000</span></div>
            </div>
            <button style={{ marginTop: 12, width: '100%', height: 34, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Lihat Profil Pelanggan →</button>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Pembayaran</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 38, height: 32, borderRadius: 6, background: 'linear-gradient(135deg,#2F6BEB,#0EA5E9)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11 }}>{order.pay.slice(0, 3).toUpperCase()}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{order.pay}</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: 'var(--muted)' }}>8842 9114 2820 4419</div>
              </div>
            </div>
            <div style={{ padding: '10px 12px', background: 'var(--ok-soft)', border: '1px solid #A7F0C5', borderRadius: 9, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--ok)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IcCheck width={12} height={12} strokeWidth={3} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#047857' }}>Pembayaran diterima</div>
                <div style={{ fontSize: 11, color: '#065F46' }}>{order.time} · {order.total}</div>
              </div>
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Catatan Pelanggan</div>
            <div style={{ padding: '10px 12px', background: 'var(--warn-soft)', border: '1px solid #FCD34D', borderRadius: 9, fontSize: 12, color: '#78350F', lineHeight: 1.5 }}>&quot;Mohon dipacking rapi karena ban tabung. Terima kasih!&quot;</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '14px 0 10px' }}>Catatan Internal</div>
            <textarea defaultValue="Sudah dipacking dengan bubble wrap 3 lapis. Kurir menjemput jam 14:00 (Andika)" placeholder="Cth. Sudah dipacking dengan bubble wrap 3 lapis" style={{ width: '100%', minHeight: 70, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '10px 12px', fontFamily: 'inherit', fontSize: 12, lineHeight: 1.5, outline: 'none', resize: 'vertical' }} />
          </section>
        </aside>
      </div>
    </main>
  );
}
