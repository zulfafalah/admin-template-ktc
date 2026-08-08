import type { ReactNode } from 'react';

export type Theme = 'light' | 'dark';

export interface NavItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string;
  badgeStyle?: React.CSSProperties;
  to: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export type NotifTab = 'all' | 'pesanan' | 'stok' | 'sistem';

export interface Notification {
  cat: Exclude<NotifTab, 'all'>;
  text: string;
  time: string;
  tag: string;
  tagBg: string;
  tagColor: string;
  icon: ReactNode;
  iconBg: string;
  iconColor: string;
  unread: boolean;
}
