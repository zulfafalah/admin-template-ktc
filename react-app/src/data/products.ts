export interface Product {
  id: string;
  tag: string;
  thumb: string;
  name: string;
  sku: string;
  category: string;
  brand: string;
  price: string;
  oldPrice?: string;
  stock: number;
  stockPct: string;
  stockColor: string;
  sold: number;
  rating: number;
  reviews: number;
  status: string;
  statusBg: string;
  statusColor: string;
  date: string;
}

export const products: Product[] = [
  { id: 'p1', tag: 'MTL', thumb: '#F59E0B', name: 'Oli Motul 300V 5W-30', sku: 'MTL-300V-5W30', category: 'Oli & Pelumas', brand: 'Motul', price: 'Rp 185.000', oldPrice: 'Rp 210.000', stock: 6, stockPct: '18%', stockColor: 'var(--danger)', sold: 890, rating: 4.8, reviews: 214, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '3 Agu 2026' },
  { id: 'p2', tag: 'DID', thumb: '#2F6BEB', name: 'Rantai DID VX3 428H', sku: 'DID-VX3-428H', category: 'Drivetrain', brand: 'DID', price: 'Rp 420.000', stock: 8, stockPct: '22%', stockColor: 'var(--danger)', sold: 412, rating: 4.9, reviews: 138, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '1 Agu 2026' },
  { id: 'p3', tag: 'MIC', thumb: '#10B981', name: 'Ban Michelin Pilot Street 2 90/80-17', sku: 'MIC-PS2-9080', category: 'Ban', brand: 'Michelin', price: 'Rp 485.000', stock: 12, stockPct: '35%', stockColor: 'var(--warn)', sold: 356, rating: 4.7, reviews: 96, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '30 Jul 2026' },
  { id: 'p4', tag: 'BRM', thumb: '#E11D48', name: 'Kampas Rem Brembo SA Depan', sku: 'BRM-SA-FR', category: 'Sistem Rem', brand: 'Brembo', price: 'Rp 245.000', stock: 4, stockPct: '12%', stockColor: 'var(--danger)', sold: 271, rating: 4.9, reviews: 84, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '28 Jul 2026' },
  { id: 'p5', tag: 'NGK', thumb: '#7C3AED', name: 'Busi NGK Iridium IX CPR8EAIX-9', sku: 'NGK-CPR8EAIX', category: 'Kelistrikan', brand: 'NGK', price: 'Rp 98.000', stock: 64, stockPct: '85%', stockColor: 'var(--ok)', sold: 620, rating: 4.8, reviews: 172, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '25 Jul 2026' },
  { id: 'p6', tag: 'YSS', thumb: '#0EA5E9', name: 'Shockbreaker YSS G-Series Belakang', sku: 'YSS-GSR-RR', category: 'Suspensi', brand: 'YSS', price: 'Rp 1.150.000', stock: 18, stockPct: '60%', stockColor: 'var(--ok)', sold: 94, rating: 4.6, reviews: 41, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '22 Jul 2026' },
  { id: 'p7', tag: 'AHM', thumb: '#F97316', name: 'Filter Udara AHM Racing', sku: 'AHM-FR-STD', category: 'Mesin', brand: 'AHM', price: 'Rp 65.000', stock: 0, stockPct: '0%', stockColor: 'var(--danger)', sold: 508, rating: 4.5, reviews: 118, status: 'Habis', statusBg: 'var(--danger-soft)', statusColor: 'var(--danger)', date: '20 Jul 2026' },
  { id: 'p8', tag: 'KTC', thumb: '#334155', name: 'Helm Full Face KTC Racing GP1', sku: 'KTC-GP1-M', category: 'Aksesoris', brand: 'KTC Racing', price: 'Rp 780.000', stock: 27, stockPct: '68%', stockColor: 'var(--ok)', sold: 189, rating: 4.7, reviews: 63, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '18 Jul 2026' },
  { id: 'p9', tag: 'FDR', thumb: '--faint', name: 'Ban FDR Sport XR Evo 70/90-14', sku: 'FDR-XREVO-7090', category: 'Ban', brand: 'FDR', price: 'Rp 210.000', stock: 41, stockPct: '78%', stockColor: 'var(--ok)', sold: 265, rating: 4.4, reviews: 58, status: 'Nonaktif', statusBg: 'var(--surface-2)', statusColor: 'var(--muted)', date: '15 Jul 2026' },
  { id: 'p10', tag: 'FCC', thumb: '#DC2626', name: 'Kampas Kopling FCC Racing', sku: 'FCC-RC-SET', category: 'Transmisi', brand: 'FCC', price: 'Rp 315.000', stock: 22, stockPct: '55%', stockColor: 'var(--ok)', sold: 143, rating: 4.6, reviews: 37, status: 'Aktif', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', date: '12 Jul 2026' },
];

export function getProduct(id: string): Product | undefined {
  return products.find(p => p.id === id);
}
