import type { NavGroup } from '../types';
import {
  IcHome, IcBox, IcStack, IcTag, IcBag, IcUsers,
  IcChart, IcWallet, IcRefund, IcCheck, IcBuilding, IcGear, IcHelmet,
} from '../components/icons';

const badgeDanger: React.CSSProperties = {
  display: 'inline-flex', padding: '1px 7px', fontSize: 10.5, fontWeight: 700,
  borderRadius: 5, background: 'var(--danger-soft)', color: 'var(--danger)',
};
const badgeAccent: React.CSSProperties = {
  display: 'inline-flex', padding: '1px 6px', fontSize: 10.5, fontWeight: 800,
  borderRadius: 5, background: 'var(--accent-soft)', color: 'var(--accent)',
};
const badgeWarn: React.CSSProperties = {
  display: 'inline-flex', padding: '1px 7px', fontSize: 10.5, fontWeight: 700,
  borderRadius: 5, background: 'var(--warn-soft)', color: 'var(--warn)',
};
const badgeViolet: React.CSSProperties = {
  display: 'inline-flex', padding: '1px 7px', fontSize: 10.5, fontWeight: 700,
  borderRadius: 5, background: 'var(--violet-soft)', color: 'var(--violet)',
};

export const navGroups: NavGroup[] = [
  {
    label: 'Utama',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: <IcHome />, to: '/' }],
  },
  {
    label: 'Katalog',
    items: [
      { id: 'products', label: 'Produk', icon: <IcBox />, to: '/products', badge: '2.8k' },
      { id: 'inventory', label: 'Inventory', icon: <IcStack />, to: '/inventory', badge: '14', badgeStyle: badgeWarn },
      { id: 'categories', label: 'Kategori & Brand', icon: <IcTag />, to: '/categories' },
    ],
  },
  {
    label: 'Transaksi & Sales',
    items: [
      { id: 'orders', label: 'Pesanan', icon: <IcBag />, to: '/orders', badge: '38', badgeStyle: badgeDanger },
      { id: 'customers', label: 'Pelanggan', icon: <IcUsers />, to: '/customers' },
      { id: 'pricing', label: 'Harga & Tier', icon: <IcChart />, to: '/pricing' },
      { id: 'promo', label: 'Promo', icon: <IcTag />, to: '/promo' },
      { id: 'wallet', label: 'Wallet & Saldo', icon: <IcWallet />, to: '/wallet' },
      { id: 'claims', label: 'Klaim', icon: <IcRefund />, to: '/claims', badge: '4', badgeStyle: badgeDanger },
    ],
  },
  {
    label: 'Engagement',
    items: [
      { id: 'reviews', label: 'Review & Rating', icon: <IcCheck />, to: '/reviews' },
      { id: 'blog', label: 'Blog / Racing News', icon: <IcBuilding />, to: '/blog' },
      { id: 'loyalty', label: 'Loyalti & Referral', icon: <IcGear />, to: '/loyalty' },
      { id: 'chat', label: 'Live Chat', icon: <IcHelmet />, to: '/chat', badge: '3', badgeStyle: badgeAccent },
    ],
  },
  {
    label: 'Analitik & Sistem',
    items: [
      { id: 'reports', label: 'Laporan', icon: <IcChart />, to: '/reports' },
      { id: 'widgets', label: 'Widgets', icon: <IcStack />, to: '/widgets', badge: 'NEW', badgeStyle: badgeViolet },
      { id: 'users', label: 'User & Role', icon: <IcUsers />, to: '/users' },
      { id: 'settings', label: 'Pengaturan', icon: <IcGear />, to: '/settings' },
    ],
  },
];
