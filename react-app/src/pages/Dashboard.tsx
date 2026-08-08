import { Link } from 'react-router-dom';
import { IcCart, IcBox, IcWarn, IcUsers, IcChart, IcRefund, IcTrendUp, IcDownload, IcPlus, IcMoreH } from '../components/icons';
import { TrendChart, DonutChart } from '../components/charts';

interface KpiCard {
  label: string;
  value: string;
  delta: string;
  deltaUp: boolean;
  compare: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

const kpis: KpiCard[] = [
  { label: 'Revenue Bulan Ini', value: 'Rp 342,8 jt', delta: '+18,4%', deltaUp: true, compare: 'vs Rp 289,4 jt', icon: <IcChart />, iconBg: 'var(--accent-soft)', iconColor: 'var(--accent)' },
  { label: 'Pesanan Baru', value: '1.284', delta: '+9,2%', deltaUp: true, compare: 'vs 1.176 bulan lalu', icon: <IcCart />, iconBg: 'var(--ok-soft)', iconColor: 'var(--ok)' },
  { label: 'Stok Menipis', value: '14', delta: '+3', deltaUp: false, compare: 'vs 11 minggu lalu', icon: <IcWarn />, iconBg: 'var(--warn-soft)', iconColor: 'var(--warn)' },
  { label: 'Pelanggan Baru', value: '286', delta: '+12,7%', deltaUp: true, compare: 'vs 254 bulan lalu', icon: <IcUsers />, iconBg: 'var(--violet-soft)', iconColor: 'var(--violet)' },
];

const trendCurrent = [8.1, 8.4, 8.9, 8.6, 9.4, 9.8, 9.5, 10.1, 10.6, 10.3, 10.9, 11.4, 11.1, 11.8, 12.2, 11.9, 12.5, 13.1, 12.8, 13.4, 13.8, 13.5, 14.1, 14.6, 14.2, 14.8, 15.2, 14.9, 15.4, 14.7];
const trendPrevious = [7.0, 7.1, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 8.0, 8.1, 8.2, 8.3, 8.4, 8.4, 8.5, 8.6, 8.7, 8.7, 8.8, 8.9, 9.0, 9.0, 9.1, 9.2, 9.2, 9.3, 9.4, 9.4];

const monthAbbr = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const trendStart = new Date(2026, 6, 9); // 9 Jul 2026
const trendLabels = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(trendStart);
  d.setDate(d.getDate() + i);
  return `${d.getDate()} ${monthAbbr[d.getMonth()]}`;
});

const orderStatuses = [
  { label: 'Selesai', count: 612, color: 'var(--ok)' },
  { label: 'Dikirim', count: 328, color: 'var(--info)' },
  { label: 'Diproses', count: 210, color: 'var(--accent)' },
  { label: 'Menunggu Bayar', count: 98, color: 'var(--warn)' },
  { label: 'Dibatalkan', count: 36, color: 'var(--danger)' },
];

interface OrderRow {
  id: string;
  time: string;
  items: number;
  name: string;
  city: string;
  initials: string;
  avatarBg: string;
  status: string;
  statusBg: string;
  statusColor: string;
  total: string;
}

const recentOrders: OrderRow[] = [
  { id: '#KTC-8419', time: '2 mnt lalu', items: 3, name: 'Rizky Firmansyah', city: 'Bandung', initials: 'RF', avatarBg: '#2F6BEB', status: 'Menunggu Bayar', statusBg: 'var(--warn-soft)', statusColor: 'var(--warn)', total: 'Rp 2.870.000' },
  { id: '#KTC-8418', time: '12 mnt lalu', items: 1, name: 'Dimas Ariansyah', city: 'Surabaya', initials: 'DA', avatarBg: '#10B981', status: 'Diproses', statusBg: 'var(--accent-soft)', statusColor: 'var(--accent)', total: 'Rp 1.284.000' },
  { id: '#KTC-8302', time: '1 jam lalu', items: 2, name: 'Sari Wulandari', city: 'Yogyakarta', initials: 'SW', avatarBg: '#7C3AED', status: 'Dikirim', statusBg: 'var(--info-soft)', statusColor: 'var(--info)', total: 'Rp 906.000' },
  { id: '#KTC-8289', time: '4 jam lalu', items: 1, name: 'Ahmad Hidayat', city: 'Medan', initials: 'AH', avatarBg: '#E11D48', status: 'Dibatalkan', statusBg: 'var(--danger-soft)', statusColor: 'var(--danger)', total: 'Rp 342.000' },
  { id: '#KTC-8188', time: '6 jam lalu', items: 4, name: 'Nadia Putri', city: 'Semarang', initials: 'NP', avatarBg: '#F59E0B', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 1.680.000' },
  { id: '#KTC-8104', time: '9 jam lalu', items: 2, name: 'Bagas Prasetyo', city: 'Malang', initials: 'BP', avatarBg: '#0EA5E9', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 774.000' },
];

interface TopProduct {
  tag: string;
  thumb: string;
  name: string;
  sold: number;
  revenue: string;
  growth: string;
}

const topProducts: TopProduct[] = [
  { tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', sold: 214, revenue: 'Rp 64,2 jt', growth: '+24%' },
  { tag: 'MIC', thumb: '#10B981', name: 'Ban Michelin PS2 90/80-17', sold: 168, revenue: 'Rp 58,8 jt', growth: '+11%' },
  { tag: 'BRM', thumb: '#E11D48', name: 'Kampas Rem Brembo SA', sold: 152, revenue: 'Rp 27,4 jt', growth: '+9%' },
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sold: 140, revenue: 'Rp 25,2 jt', growth: '+16%' },
  { tag: 'NGK', thumb: '#7C3AED', name: 'Busi NGK Iridium IX', sold: 131, revenue: 'Rp 9,8 jt', growth: '+6%' },
];

interface LowStock {
  tag: string;
  thumb: string;
  name: string;
  sku: string;
  stock: number;
  min: number;
  critical: string;
}

const lowStock: LowStock[] = [
  { tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', sku: 'DID-VX3-428H', stock: 8, min: 20, critical: 'var(--danger)' },
  { tag: 'MIC', thumb: '#10B981', name: 'Ban Michelin PS2 90/80-17', sku: 'MIC-PS2-9080', stock: 12, min: 25, critical: 'var(--warn)' },
  { tag: 'BRM', thumb: '#E11D48', name: 'Kampas Rem Brembo SA', sku: 'BRM-SA-FR', stock: 4, min: 15, critical: 'var(--danger)' },
  { tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sku: 'MTL-300V-5W30', stock: 6, min: 20, critical: 'var(--danger)' },
];

interface ReturnCase {
  id: string;
  reason: string;
  tagBg: string;
  tagColor: string;
  desc: string;
  customer: string;
  date: string;
}

const returns: ReturnCase[] = [
  { id: '#RT-0231', reason: 'Rusak', tagBg: 'var(--danger-soft)', tagColor: 'var(--danger)', desc: 'Kampas rem retak saat diterima', customer: 'Yusuf Maulana', date: '6 Agu' },
  { id: '#RT-0230', reason: 'Salah Ukuran', tagBg: 'var(--warn-soft)', tagColor: 'var(--warn)', desc: 'Ban tidak sesuai ukuran velg', customer: 'Citra Amelia', date: '5 Agu' },
  { id: '#RT-0229', reason: 'Tidak Sesuai', tagBg: 'var(--accent-soft)', tagColor: 'var(--accent)', desc: 'Warna helm berbeda dari foto', customer: 'Fajar Nugroho', date: '5 Agu' },
];

interface NewCustomer {
  initials: string;
  avatar: string;
  name: string;
  city: string;
  time: string;
  badge?: string;
}

const newCustomers: NewCustomer[] = [
  { initials: 'AR', avatar: '#2F6BEB', name: 'Andra Ramadhan', city: 'Bekasi', time: '18 mnt lalu', badge: 'VIP' },
  { initials: 'LP', avatar: '#10B981', name: 'Lestari Puspita', city: 'Depok', time: '1 jam lalu' },
  { initials: 'TW', avatar: '#F59E0B', name: 'Teguh Wibowo', city: 'Bogor', time: '2 jam lalu' },
  { initials: 'MH', avatar: '#7C3AED', name: 'Maya Hartono', city: 'Tangerang', time: '3 jam lalu' },
];

export default function Dashboard() {
  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Greet + quick actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Selamat datang kembali, Rizal 👋</div>
          <div style={{ fontSize: 15, color: 'var(--ink-2)', marginTop: 2 }}>
            Berikut ringkasan operasional toko hari ini — <span style={{ color: 'var(--ink)', fontWeight: 700 }}>Jumat, 7 Agustus 2026</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 38, padding: '0 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <IcDownload width={14} height={14} />
            Ekspor Laporan
          </button>
          <Link to="/products/new" style={{ height: 38, padding: '0 14px', borderRadius: 10, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', boxShadow: '0 6px 14px rgba(47,107,235,.28)' }}>
            <IcPlus width={14} height={14} />
            Tambah Produk
          </Link>
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 16 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14, boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{k.label}</div>
                <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4, lineHeight: 1.1 }}>{k.value}</div>
              </div>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: k.iconBg, color: k.iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {k.icon}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 6, fontSize: 11.5, fontWeight: 700, background: k.deltaUp ? 'var(--ok-soft)' : 'var(--danger-soft)', color: k.deltaUp ? 'var(--ok)' : 'var(--danger)' }}>
                <IcTrendUp width={11} height={11} style={{ transform: k.deltaUp ? undefined : 'rotate(180deg)' }} />
                {k.delta}
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{k.compare}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main analytics row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* Sales trend chart */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>Tren Penjualan</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Perbandingan 30 hari terakhir vs periode sebelumnya</div>
            </div>
            <div style={{ display: 'flex', gap: 4, padding: 3, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 9 }}>
              {['7H', '30H', '90H', '1T'].map(t => (
                <button key={t} style={{ padding: '5px 10px', borderRadius: 6, border: 0, background: t === '30H' ? 'var(--surface)' : 'transparent', boxShadow: t === '30H' ? 'var(--shadow-xs)' : 'none', fontSize: 11.5, fontWeight: t === '30H' ? 700 : 600, color: t === '30H' ? 'var(--ink)' : 'var(--muted)', cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 22, marginBottom: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />Periode ini</div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 2 }}>Rp 342,8 jt</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--faint)' }} />Periode sebelumnya</div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 2, color: 'var(--muted)' }}>Rp 289,4 jt</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--ok)' }} />Rata-rata harian</div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 2 }}>Rp 11,4 jt</div>
            </div>
          </div>
          <TrendChart current={trendCurrent} previous={trendPrevious} labels={trendLabels} />
        </div>

        {/* Order status donut */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', boxShadow: 'var(--shadow-xs)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>Status Pesanan</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Total 1.284 pesanan bulan ini</div>
            </div>
            <button style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IcMoreH width={14} height={14} />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ flexShrink: 0 }}><DonutChart data={orderStatuses} /></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {orderStatuses.map(s => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: 'var(--ink-2)', flex: 1 }}>{s.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace" }}>{s.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent orders + Top products */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--divider)' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>Pesanan Terbaru</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{recentOrders.length} pesanan dalam 24 jam terakhir</div>
            </div>
            <Link to="/orders" style={{ fontSize: 12.5, fontWeight: 700 }}>Lihat semua →</Link>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)' }}>
                <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Order</th>
                <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Pelanggan</th>
                <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
                <th style={{ textAlign: 'right', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id} style={{ borderTop: '1px solid var(--divider)' }}>
                  <td style={{ padding: '11px 20px' }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, fontWeight: 600, color: 'var(--ink)' }}>{o.id}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 1 }}>{o.time} · {o.items} item</div>
                  </td>
                  <td style={{ padding: '11px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 26, height: 26, borderRadius: '50%', background: o.avatarBg, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10.5, fontWeight: 700, flexShrink: 0 }}>{o.initials}</div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 180 }}>{o.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.city}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '11px 12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: o.statusBg, color: o.statusColor }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />{o.status}
                    </span>
                  </td>
                  <td style={{ padding: '11px 20px', textAlign: 'right', fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5 }}>{o.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--divider)' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>Produk Terlaris</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Bulan Agustus 2026</div>
            </div>
            <Link to="/products" style={{ fontSize: 12.5, fontWeight: 700 }}>Detail →</Link>
          </div>
          <div style={{ padding: '6px 12px 12px' }}>
            {topProducts.map(p => (
              <div key={p.tag} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 8px', borderRadius: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: p.thumb, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11 }}>{p.tag}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 2 }}>
                    <span style={{ fontSize: 11, color: 'var(--muted)' }}>{p.sold} terjual</span>
                    <span style={{ width: 3, height: 3, background: 'var(--faint)', borderRadius: '50%' }} />
                    <span style={{ fontSize: 11, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>{p.revenue}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: 700, color: 'var(--ok)', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <IcTrendUp width={11} height={11} strokeWidth={2.4} />
                  {p.growth}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 16 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--warn-soft)', color: 'var(--warn)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IcWarn width={16} height={16} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Stok Menipis</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{lowStock.length} produk perlu di-restock segera</div>
              </div>
            </div>
            <Link to="/inventory" style={{ fontSize: 12.5, fontWeight: 700 }}>Kelola →</Link>
          </div>
          <div style={{ padding: '4px 8px 8px' }}>
            {lowStock.map(s => (
              <div key={s.sku} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: s.thumb, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{s.tag}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: "'JetBrains Mono',monospace" }}>SKU {s.sku}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 800, color: s.critical }}>{s.stock}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>min. {s.min}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--danger-soft)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IcRefund width={16} height={16} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Retur & Komplain</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{returns.length} kasus butuh review</div>
              </div>
            </div>
          </div>
          <div style={{ padding: '8px 12px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {returns.map(r => (
              <div key={r.id} style={{ padding: 10, borderRadius: 8, border: '1px solid var(--divider)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, fontWeight: 700 }}>{r.id}</div>
                  <span style={{ padding: '1px 7px', borderRadius: 5, fontSize: 10.5, fontWeight: 700, background: r.tagBg, color: r.tagColor }}>{r.reason}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.35 }}>{r.desc}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{r.customer} · {r.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IcUsers width={16} height={16} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Pelanggan Baru</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{newCustomers.length} registrasi terbaru</div>
              </div>
            </div>
          </div>
          <div style={{ padding: '8px 12px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {newCustomers.map(c => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 8px', borderRadius: 8 }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: c.avatar, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{c.initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{c.city} · {c.time}</div>
                </div>
                {c.badge && (
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent)', background: 'var(--accent-soft)', padding: '2px 6px', borderRadius: 5 }}>{c.badge}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
