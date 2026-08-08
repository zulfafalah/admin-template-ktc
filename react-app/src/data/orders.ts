export interface Order {
  id: string;
  name: string;
  city: string;
  initials: string;
  avatarBg: string;
  itemName: string;
  itemCount: string;
  pay: string;
  payStatus: string;
  payColor: string;
  courier: string;
  resi: string;
  status: string;
  statusBg: string;
  statusColor: string;
  total: string;
  time: string;
}

export const orders: Order[] = [
  { id: '#KTC-8419', name: 'Rizky Firmansyah', city: 'Surabaya', initials: 'RF', avatarBg: '#2F6BEB', itemName: 'Oli Motul 300V + 3 lainnya', itemCount: '4 item', pay: 'VA BCA', payStatus: 'Lunas', payColor: 'var(--ok)', courier: 'J&T Express', resi: 'JT8842914', status: 'Dikirim', statusBg: 'var(--accent-soft)', statusColor: 'var(--accent)', total: 'Rp 2.870.000', time: '5 Agu, 08:38' },
  { id: '#KTC-8418', name: 'Dimas Ariansyah', city: 'Bandung', initials: 'DA', avatarBg: '#10B981', itemName: 'Rantai DID VX3 428H', itemCount: '1 item', pay: 'QRIS', payStatus: 'Lunas', payColor: 'var(--ok)', courier: 'JNE Reguler', resi: 'JN9231882', status: 'Diproses', statusBg: 'var(--warn-soft)', statusColor: 'var(--warn)', total: 'Rp 1.284.000', time: '5 Agu, 07:12' },
  { id: '#KTC-8302', name: 'Sari Wulandari', city: 'Yogyakarta', initials: 'SW', avatarBg: '#7C3AED', itemName: 'Busi NGK Iridium × 2', itemCount: '2 item', pay: 'GoPay', payStatus: 'Lunas', payColor: 'var(--ok)', courier: 'SiCepat', resi: 'SC7729014', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 906.000', time: '4 Agu, 19:44' },
  { id: '#KTC-8289', name: 'Ahmad Hidayat', city: 'Medan', initials: 'AH', avatarBg: '#E11D48', itemName: 'Kampas Rem Brembo SA', itemCount: '1 item', pay: 'Transfer Manual', payStatus: 'Dibatalkan', payColor: 'var(--danger)', courier: '-', resi: '-', status: 'Batal', statusBg: 'var(--danger-soft)', statusColor: 'var(--danger)', total: 'Rp 342.000', time: '4 Agu, 15:20' },
  { id: '#KTC-8188', name: 'Nadia Putri', city: 'Semarang', initials: 'NP', avatarBg: '#F59E0B', itemName: 'Helm KTC GP1 + 3 lainnya', itemCount: '4 item', pay: 'VA Mandiri', payStatus: 'Lunas', payColor: 'var(--ok)', courier: 'AnterAja', resi: 'AA5541223', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 1.680.000', time: '4 Agu, 11:02' },
  { id: '#KTC-8104', name: 'Bagas Prasetyo', city: 'Malang', initials: 'BP', avatarBg: '#0EA5E9', itemName: 'Shockbreaker YSS G-Series', itemCount: '1 item', pay: 'QRIS', payStatus: 'Lunas', payColor: 'var(--ok)', courier: 'J&T Express', resi: 'JT8841207', status: 'Selesai', statusBg: 'var(--ok-soft)', statusColor: 'var(--ok)', total: 'Rp 774.000', time: '3 Agu, 20:38' },
  { id: '#KTC-8073', name: 'Citra Amelia', city: 'Depok', initials: 'CA', avatarBg: '#DC2626', itemName: 'Ban FDR Sport XR Evo', itemCount: '2 item', pay: 'VA BNI', payStatus: 'Menunggu', payColor: 'var(--warn)', courier: '-', resi: '-', status: 'Menunggu Bayar', statusBg: 'var(--warn-soft)', statusColor: 'var(--warn)', total: 'Rp 420.000', time: '3 Agu, 16:55' },
  { id: '#KTC-8041', name: 'Fajar Nugroho', city: 'Bekasi', initials: 'FN', avatarBg: '#334155', itemName: 'Kampas Kopling FCC Racing', itemCount: '1 item', pay: 'GoPay', payStatus: 'Lunas', payColor: 'var(--ok)', courier: 'JNE YES', resi: 'JN9230115', status: 'Dikirim', statusBg: 'var(--accent-soft)', statusColor: 'var(--accent)', total: 'Rp 315.000', time: '3 Agu, 09:18' },
];
