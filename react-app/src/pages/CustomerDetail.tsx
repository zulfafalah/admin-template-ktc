import { useNavigate, useParams } from 'react-router-dom';
import { IcMessage, IcMail, IcCart, IcTruck, IcCheck, IcRefund } from '../components/icons';
import { getCustomer } from '../data/customers';

const kpis = [
  { label: 'Order Selesai', value: '38', hint: '90,5% completion', color: 'var(--ok)' },
  { label: 'Order Dibatalkan', value: '2', hint: '4,8% cancel rate', color: 'var(--danger)' },
  { label: 'Item per Order', value: '2,4', hint: 'rata-rata', color: 'var(--ink-2)' },
  { label: 'Hari sejak order', value: '3', hint: 'terakhir belanja', color: 'var(--ink-2)' },
];

const custOrders = [
  { id: '#KTC-8419', date: '5 Agu 2026', itemName: 'Oli Motul 300V + 3 lainnya', itemCount: '4 item', status: 'Dikirim', statusBg: 'var(--accent-soft)', statusColor: 'var(--accent)', total: 'Rp 2.870.000' },
  { id: '#KTC-8210', date: '28 Jul 2026', itemName: 'Ban Michelin PS2', itemCount: '2 item', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 970.000' },
  { id: '#KTC-8087', date: '14 Jul 2026', itemName: 'Kampas Rem Brembo', itemCount: '1 item', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 245.000' },
  { id: '#KTC-7944', date: '2 Jul 2026', itemName: 'Rantai DID VX3 + Gear Set', itemCount: '3 item', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 680.000' },
  { id: '#KTC-7802', date: '19 Jun 2026', itemName: 'Helm KTC Racing GP1', itemCount: '1 item', status: 'Batal', statusBg: 'var(--danger-soft)', statusColor: 'var(--danger)', total: 'Rp 780.000' },
  { id: '#KTC-7655', date: '5 Jun 2026', itemName: 'Busi NGK + Filter Udara', itemCount: '2 item', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 163.000' },
];

const favs = [
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', bought: 8 },
  { tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', bought: 5 },
  { tag: 'NGK', thumb: '#7C3AED', name: 'Busi NGK Iridium IX', bought: 4 },
];

const activity = [
  { icon: <IcCart width={14} height={14} />, bg: 'var(--accent-soft)', color: 'var(--accent)', text: 'Membuat pesanan <b>#KTC-8419</b> senilai Rp 2.870.000', time: '5 Agu 2026, 08:38' },
  { icon: <IcTruck width={14} height={14} />, bg: 'var(--info-soft)', color: 'var(--info)', text: 'Pesanan <b>#KTC-8210</b> diterima di alamat utama', time: '30 Jul 2026, 11:04' },
  { icon: <IcCheck width={14} height={14} />, bg: 'var(--ok-soft)', color: 'var(--ok)', text: 'Memberi rating <b>5 bintang</b> untuk Ban Michelin PS2', time: '29 Jul 2026, 19:22' },
  { icon: <IcRefund width={14} height={14} />, bg: 'var(--danger-soft)', color: 'var(--danger)', text: 'Membatalkan pesanan <b>#KTC-7802</b>', time: '19 Jun 2026, 16:40' },
  { icon: <IcCart width={14} height={14} />, bg: 'var(--accent-soft)', color: 'var(--accent)', text: 'Menambahkan 3 produk ke wishlist', time: '12 Jun 2026, 09:15' },
];

const addresses = [
  { label: 'Rumah', primary: true, name: 'Rizky Firmansyah', phone: '+62 812-3421-8802', text: 'Jl. Rungkut Industri Blok 8 No. 42, Kec. Rungkut, Kota Surabaya, Jawa Timur 60293' },
  { label: 'Kantor', primary: false, name: 'Rizky Firmansyah', phone: '+62 812-3421-8802', text: 'Grand City Mall Lt. 3, Jl. Walikota Mustajab, Surabaya, Jawa Timur 60272' },
];

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const customer = getCustomer(id ?? '');

  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <button onClick={() => navigate('/customers')} style={{ all: 'unset', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'var(--muted)', cursor: 'pointer' }}>
          <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
          Kembali ke Pelanggan
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcMessage width={13} height={13} />Chat WhatsApp
          </button>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 9, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcMail width={13} height={13} />Kirim Email
          </button>
          <button style={{ height: 36, padding: '0 14px', borderRadius: 9, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 12.5, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)' }}>Edit Profil</button>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 24px', boxShadow: 'var(--shadow-xs)', display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 84, height: 84, borderRadius: '50%', background: customer?.avatar ?? 'linear-gradient(135deg,#7C3AED,#2F6BEB)', color: '#fff', fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 8px 20px rgba(124,58,237,.3)' }}>{customer?.initials ?? '?'}</div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ padding: '3px 9px', borderRadius: 5, background: customer?.tierBg ?? 'var(--warn-soft)', color: customer?.tierColor ?? 'var(--warn)', fontSize: 11.5, fontWeight: 700 }}>{customer?.tier ?? 'VIP'}</span>
            <span style={{ padding: '3px 9px', borderRadius: 5, background: 'var(--ok-soft)', color: 'var(--ok)', fontSize: 11.5, fontWeight: 700 }}>● Aktif</span>
            <span style={{ fontSize: 11.5, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>#{(id ?? 'CUST-00000').toUpperCase()}</span>
          </div>
          <h2 style={{ margin: '6px 0 0', fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>{customer?.name ?? 'Pelanggan tidak ditemukan'}</h2>
          <div style={{ display: 'flex', gap: 14, marginTop: 6, fontSize: 12.5, color: 'var(--muted)', flexWrap: 'wrap' }}>
            <span>{customer?.email}</span>
            <span>{customer?.phone}</span>
            <span>{customer?.city}</span>
            <span>Member sejak {customer?.since}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 22, paddingLeft: 22, borderLeft: '1px dashed var(--divider)' }}>
          <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Total Order</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em' }}>{customer?.orders ?? 0}</div></div>
          <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Total Belanja</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em', color: 'var(--ok)' }}>{customer?.spend ?? '-'}</div></div>
          <div><div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>Avg. Order</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.015em' }}>Rp 297rb</div></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 18, alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
            {kpis.map(k => (
              <div key={k.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{k.label}</div>
                <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 2 }}>{k.value}</div>
                <div style={{ fontSize: 11, color: k.color, fontWeight: 700, marginTop: 2 }}>{k.hint}</div>
              </div>
            ))}
          </div>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Riwayat Pesanan</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Menampilkan {custOrders.length} pesanan terbaru</div>
              </div>
              <a href="#" style={{ fontSize: 12.5, fontWeight: 700 }}>Lihat {customer?.orders ?? 0} pesanan →</a>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)' }}>
                  <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Order</th>
                  <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Item</th>
                  <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
                  <th style={{ textAlign: 'right', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {custOrders.map(o => (
                  <tr key={o.id} style={{ borderTop: '1px solid var(--divider)' }}>
                    <td style={{ padding: '10px 20px' }}>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: 'var(--accent)' }}>{o.id}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.date}</div>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ fontWeight: 600 }}>{o.itemName}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.itemCount}</div>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: o.statusBg, color: o.statusColor }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{o.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 20px', textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{o.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)' }}>
              <div style={{ fontSize: 14, fontWeight: 800 }}>Produk Favorit</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>Berdasarkan frekuensi pembelian</div>
            </div>
            <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
              {favs.map(f => (
                <div key={f.tag} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, border: '1px solid var(--divider)', borderRadius: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: f.thumb, color: '#fff', fontWeight: 700, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{f.tag}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{f.bought}× dibeli</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 14 }}>Aktivitas Terbaru</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {activity.map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px dashed var(--divider)' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: a.bg, color: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{a.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: a.text }} />
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Alamat</div>
              <button style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent)', background: 'transparent', border: 0, cursor: 'pointer' }}>+ Tambah</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {addresses.map(a => (
                <div key={a.label} style={{ padding: 10, borderRadius: 10, border: `1px solid ${a.primary ? 'var(--accent)' : 'var(--divider)'}`, background: a.primary ? 'var(--accent-soft)' : 'transparent' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div style={{ fontWeight: 700, fontSize: 12.5 }}>{a.label}</div>
                    {a.primary && <span style={{ padding: '1px 7px', borderRadius: 5, background: 'var(--accent-soft)', color: 'var(--accent)', fontSize: 10, fontWeight: 800 }}>UTAMA</span>}
                  </div>
                  <div style={{ fontSize: 11.5, fontWeight: 600 }}>{a.name} · {a.phone}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)', lineHeight: 1.5, marginTop: 3 }}>{a.text}</div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Segmen & Tag</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span style={{ padding: '4px 10px', background: 'var(--warn-soft)', color: 'var(--warn)', borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>VIP</span>
              <span style={{ padding: '4px 10px', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>Loyal Buyer</span>
              <span style={{ padding: '4px 10px', background: 'var(--ok-soft)', color: 'var(--ok)', borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>Repeat &gt;10x</span>
              <span style={{ padding: '4px 10px', background: 'var(--violet-soft)', color: 'var(--violet)', borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>Racing Enthusiast</span>
              <button style={{ padding: '4px 10px', background: 'transparent', border: '1px dashed var(--border-strong)', color: 'var(--muted)', borderRadius: 6, fontSize: 11.5, fontWeight: 700, cursor: 'pointer' }}>+ Tag</button>
            </div>
          </section>

          <section style={{ background: 'linear-gradient(135deg,#F59E0B,#E11D48)', color: '#fff', borderRadius: 14, padding: '18px 20px', boxShadow: 'var(--shadow-md)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,.15)' }} />
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Loyalty Poin</div>
              <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>4.284</div>
              <div style={{ fontSize: 11.5, opacity: 0.85, marginTop: 2 }}>≈ Rp 428.400 voucher</div>
              <div style={{ height: 1, background: 'rgba(255,255,255,.2)', margin: '12px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <span style={{ opacity: 0.85 }}>Progress ke Platinum</span>
                <span style={{ fontWeight: 800 }}>78%</span>
              </div>
              <div style={{ height: 5, background: 'rgba(255,255,255,.2)', borderRadius: 3, overflow: 'hidden', marginTop: 6 }}>
                <div style={{ width: '78%', height: '100%', background: '#fff', borderRadius: 3 }} />
              </div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
