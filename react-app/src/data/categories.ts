export interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  count: number;
  bg: string;
  color: string;
  depth: number;
}

export const categoryTree: CategoryRow[] = [
  { id: 'oli-pelumas', name: 'Oli & Pelumas', slug: 'oli-pelumas', count: 184, bg: 'var(--accent-soft)', color: 'var(--accent)', depth: 0 },
  { id: 'ban', name: 'Ban', slug: 'ban', count: 96, bg: 'var(--ok-soft)', color: 'var(--ok)', depth: 0 },
  { id: 'sistem-rem', name: 'Sistem Rem', slug: 'sistem-rem', count: 74, bg: 'var(--danger-soft)', color: 'var(--danger)', depth: 0 },
  { id: 'drivetrain', name: 'Drivetrain', slug: 'drivetrain', count: 62, bg: 'var(--violet-soft)', color: 'var(--violet)', depth: 0 },
  { id: 'kelistrikan', name: 'Kelistrikan', slug: 'kelistrikan', count: 118, bg: 'var(--warn-soft)', color: 'var(--warn)', depth: 0 },
  { id: 'suspensi', name: 'Suspensi', slug: 'suspensi', count: 48, bg: 'var(--info-soft)', color: 'var(--info)', depth: 0 },
  { id: 'aksesoris', name: 'Aksesoris', slug: 'aksesoris', count: 210, bg: 'var(--accent-soft)', color: 'var(--accent)', depth: 0 },
];

export interface BrandRow {
  id: string;
  name: string;
  mono: string;
  bg: string;
  count: number;
  origin: string;
  dot: string;
}

export const brands: BrandRow[] = [
  { id: 'motul', name: 'Motul', mono: 'ML', bg: 'linear-gradient(135deg,#E11D48,#7C3AED)', count: 42, origin: 'Perancis', dot: 'var(--ok)' },
  { id: 'did', name: 'DID', mono: 'DD', bg: 'linear-gradient(135deg,#2F6BEB,#0EA5E9)', count: 28, origin: 'Jepang', dot: 'var(--ok)' },
  { id: 'michelin', name: 'Michelin', mono: 'MI', bg: 'linear-gradient(135deg,#10B981,#0EA5E9)', count: 36, origin: 'Perancis', dot: 'var(--ok)' },
  { id: 'brembo', name: 'Brembo', mono: 'BR', bg: 'linear-gradient(135deg,#DC2626,#F59E0B)', count: 31, origin: 'Italia', dot: 'var(--ok)' },
  { id: 'ngk', name: 'NGK', mono: 'NG', bg: 'linear-gradient(135deg,#7C3AED,#2F6BEB)', count: 22, origin: 'Jepang', dot: 'var(--ok)' },
  { id: 'yss', name: 'YSS', mono: 'YS', bg: 'linear-gradient(135deg,#0EA5E9,#2F6BEB)', count: 19, origin: 'Thailand', dot: 'var(--ok)' },
  { id: 'ahm', name: 'AHM', mono: 'AH', bg: 'linear-gradient(135deg,#F97316,#F59E0B)', count: 54, origin: 'Indonesia', dot: 'var(--ok)' },
  { id: 'fdr', name: 'FDR', mono: 'FD', bg: 'linear-gradient(135deg,#334155,#0F1B2D)', count: 27, origin: 'Indonesia', dot: 'var(--muted)' },
  { id: 'fcc', name: 'FCC', mono: 'FC', bg: 'linear-gradient(135deg,#DC2626,#7C3AED)', count: 16, origin: 'Jepang', dot: 'var(--ok)' },
  { id: 'ktc-racing', name: 'KTC Racing', mono: 'KR', bg: 'linear-gradient(135deg,#334155,#111A2E)', count: 38, origin: 'Indonesia', dot: 'var(--ok)' },
];
