export interface Customer {
  id: string;
  name: string;
  initials: string;
  avatar: string;
  since: string;
  email: string;
  phone: string;
  city: string;
  orders: number;
  spend: string;
  tier: string;
  tierBg: string;
  tierColor: string;
  lastActive: string;
}

export const customers: Customer[] = [
  { id: 'cust-04812', name: 'Rizky Firmansyah', initials: 'RF', avatar: 'linear-gradient(135deg,#7C3AED,#2F6BEB)', since: 'Mar 2024', email: 'rizky.f@gmail.com', phone: '+62 812-3421-8802', city: 'Surabaya', orders: 42, spend: 'Rp 12.480.000', tier: 'VIP', tierBg: 'var(--warn-soft)', tierColor: 'var(--warn)', lastActive: '2 mnt lalu' },
  { id: 'cust-04713', name: 'Dimas Ariansyah', initials: 'DA', avatar: 'linear-gradient(135deg,#10B981,#0EA5E9)', since: 'Jan 2025', email: 'dimas.a@gmail.com', phone: '+62 813-5521-9042', city: 'Bandung', orders: 18, spend: 'Rp 5.240.000', tier: 'Reguler', tierBg: 'var(--accent-soft)', tierColor: 'var(--accent)', lastActive: '12 mnt lalu' },
  { id: 'cust-04698', name: 'Sari Wulandari', initials: 'SW', avatar: 'linear-gradient(135deg,#F59E0B,#E11D48)', since: 'Jun 2023', email: 'sari.w@gmail.com', phone: '+62 856-2214-7731', city: 'Yogyakarta', orders: 67, spend: 'Rp 21.680.000', tier: 'VIP', tierBg: 'var(--warn-soft)', tierColor: 'var(--warn)', lastActive: '1 jam lalu' },
  { id: 'cust-04655', name: 'Ahmad Hidayat', initials: 'AH', avatar: 'linear-gradient(135deg,#334155,#0F1B2D)', since: 'Sep 2025', email: 'ahmad.h@gmail.com', phone: '+62 821-9034-2210', city: 'Medan', orders: 3, spend: 'Rp 682.000', tier: 'Baru', tierBg: 'var(--info-soft)', tierColor: 'var(--info)', lastActive: '4 jam lalu' },
  { id: 'cust-04601', name: 'Nadia Putri', initials: 'NP', avatar: 'linear-gradient(135deg,#EC4899,#7C3AED)', since: 'Feb 2024', email: 'nadia.p@gmail.com', phone: '+62 878-1123-6604', city: 'Semarang', orders: 29, spend: 'Rp 8.910.000', tier: 'Reguler', tierBg: 'var(--accent-soft)', tierColor: 'var(--accent)', lastActive: '6 jam lalu' },
  { id: 'cust-04588', name: 'Bagas Prasetyo', initials: 'BP', avatar: 'linear-gradient(135deg,#0EA5E9,#2F6BEB)', since: 'Nov 2023', email: 'bagas.p@gmail.com', phone: '+62 815-6672-3391', city: 'Malang', orders: 51, spend: 'Rp 15.320.000', tier: 'VIP', tierBg: 'var(--warn-soft)', tierColor: 'var(--warn)', lastActive: '9 jam lalu' },
  { id: 'cust-04552', name: 'Citra Amelia', initials: 'CA', avatar: 'linear-gradient(135deg,#DC2626,#F59E0B)', since: 'Jul 2025', email: 'citra.a@gmail.com', phone: '+62 895-3341-0087', city: 'Depok', orders: 7, spend: 'Rp 1.940.000', tier: 'Baru', tierBg: 'var(--info-soft)', tierColor: 'var(--info)', lastActive: '1 hari lalu' },
  { id: 'cust-04517', name: 'Fajar Nugroho', initials: 'FN', avatar: 'linear-gradient(135deg,#334155,#7C3AED)', since: 'Apr 2024', email: 'fajar.n@gmail.com', phone: '+62 822-7789-4415', city: 'Bekasi', orders: 24, spend: 'Rp 6.780.000', tier: 'Reguler', tierBg: 'var(--accent-soft)', tierColor: 'var(--accent)', lastActive: '2 hari lalu' },
];

export function getCustomer(id: string): Customer | undefined {
  return customers.find(c => c.id === id);
}
