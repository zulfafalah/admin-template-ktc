interface Props {
  title: string;
  description: string;
}

export default function Placeholder({ title, description }: Props) {
  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: 'var(--hero-gradient)', border: '1px solid var(--hero-border)', borderRadius: 14, padding: '26px 30px' }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', fontWeight: 800, textTransform: 'uppercase' }}>Modul</div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.015em', marginTop: 4 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.55, maxWidth: 680 }}>{description}</div>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px dashed var(--border-strong)', borderRadius: 14, padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink)' }}>Halaman tidak ditemukan</div>
        <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 6, lineHeight: 1.55, maxWidth: 560, margin: '6px auto 0' }}>
          Gunakan menu di kiri untuk berpindah halaman.
        </div>
      </div>
    </main>
  );
}
