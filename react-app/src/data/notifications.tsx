import type { Notification } from '../types';
import { IcCart, IcWarn, IcTruck, IcDb, IcShield, IcRefresh } from '../components/icons';

export const notifications: Notification[] = [
  { cat: 'pesanan', text: '<b>Pesanan baru</b> #KTC-8419 senilai <b>Rp 2.870.000</b> menunggu diproses', time: '2 mnt lalu', tag: 'BARU', tagBg: 'var(--accent-soft)', tagColor: 'var(--accent)', icon: <IcCart />, iconBg: 'var(--accent-soft)', iconColor: 'var(--accent)', unread: true },
  { cat: 'pesanan', text: 'Pembayaran <b>#KTC-8418</b> berhasil (BCA VA) — siap diproses', time: '12 mnt lalu', tag: 'DIBAYAR', tagBg: 'var(--ok-soft)', tagColor: 'var(--ok)', icon: <IcCart />, iconBg: 'var(--ok-soft)', iconColor: 'var(--ok)', unread: true },
  { cat: 'pesanan', text: 'Paket <b>#KTC-8302</b> berhasil dikirim via J&T Express', time: '1 jam lalu', tag: 'DIKIRIM', tagBg: 'var(--accent-soft)', tagColor: 'var(--accent)', icon: <IcTruck />, iconBg: 'var(--accent-soft)', iconColor: 'var(--accent)', unread: true },
  { cat: 'pesanan', text: 'Pesanan <b>#KTC-8289</b> dibatalkan pelanggan — dana dikembalikan', time: '4 jam lalu', tag: 'BATAL', tagBg: 'var(--danger-soft)', tagColor: 'var(--danger)', icon: <IcCart />, iconBg: 'var(--danger-soft)', iconColor: 'var(--danger)', unread: false },

  { cat: 'stok', text: '<b>14 produk</b> stoknya di bawah minimum. Klik untuk lihat detail.', time: '18 mnt lalu', tag: 'MENIPIS', tagBg: 'var(--warn-soft)', tagColor: 'var(--warn)', icon: <IcWarn />, iconBg: 'var(--warn-soft)', iconColor: 'var(--warn)', unread: true },
  { cat: 'stok', text: 'Stok <b>Rantai DID VX3 428H</b> tinggal <b>8 unit</b> — segera reorder', time: '2 jam lalu', tag: 'KRITIS', tagBg: 'var(--danger-soft)', tagColor: 'var(--danger)', icon: <IcWarn />, iconBg: 'var(--danger-soft)', iconColor: 'var(--danger)', unread: true },
  { cat: 'stok', text: 'Stok masuk <b>+186 unit</b> dari PO-2026-08-142 berhasil dicatat', time: '6 jam lalu', tag: 'MASUK', tagBg: 'var(--ok-soft)', tagColor: 'var(--ok)', icon: <IcWarn />, iconBg: 'var(--ok-soft)', iconColor: 'var(--ok)', unread: false },

  { cat: 'sistem', text: 'Backup database mingguan berhasil (<b>2,4 GB</b>) — tersimpan di S3', time: '2 jam lalu', tag: 'BACKUP', tagBg: 'var(--surface-2)', tagColor: 'var(--muted)', icon: <IcDb />, iconBg: 'var(--surface-2)', iconColor: 'var(--muted)', unread: true },
  { cat: 'sistem', text: 'Login mencurigakan dari <b>IP 114.79.xx.xx</b> — Chrome Windows', time: 'Kemarin', tag: 'KEAMANAN', tagBg: 'var(--danger-soft)', tagColor: 'var(--danger)', icon: <IcShield />, iconBg: 'var(--danger-soft)', iconColor: 'var(--danger)', unread: true },
  { cat: 'sistem', text: 'Update sistem v2.4.1 tersedia — perbaikan bug & performa', time: '2 hari lalu', tag: 'UPDATE', tagBg: 'var(--info-soft)', tagColor: 'var(--info)', icon: <IcRefresh />, iconBg: 'var(--info-soft)', iconColor: 'var(--info)', unread: false },
];
