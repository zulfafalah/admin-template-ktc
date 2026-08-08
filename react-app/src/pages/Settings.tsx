import { useState } from 'react';
import { IcStore, IcGear, IcCreditCard, IcTruck, IcBell, IcLock } from '../components/icons';

function Toggle({ on, onClick }: { on: boolean; onClick?: () => void }) {
  return (
    <div onClick={onClick} style={{ width: 34, height: 20, borderRadius: 12, background: on ? 'var(--accent)' : 'var(--border-strong)', position: 'relative', cursor: 'pointer', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(15,27,45,.2)' }} />
    </div>
  );
}

const settingsNav = [
  { key: 'profile', label: 'Profil Toko', icon: <IcStore width={16} height={16} /> },
  { key: 'prefs', label: 'Preferensi Sistem', icon: <IcGear width={16} height={16} /> },
  { key: 'payments', label: 'Pembayaran', icon: <IcCreditCard width={16} height={16} /> },
  { key: 'shipping', label: 'Pengiriman', icon: <IcTruck width={16} height={16} /> },
  { key: 'notif', label: 'Notifikasi', icon: <IcBell width={16} height={16} /> },
  { key: 'security', label: 'Keamanan', icon: <IcLock width={16} height={16} /> },
];

const initialPrefs = [
  { name: 'Auto-konfirmasi pembayaran', desc: 'Konfirmasi otomatis saat payment gateway melapor sukses', on: true },
  { name: 'Notifikasi stok menipis', desc: 'Kirim email saat stok produk di bawah minimum', on: true },
  { name: 'Mode maintenance', desc: 'Nonaktifkan sementara storefront untuk pelanggan', on: false },
  { name: 'Izinkan tamu checkout', desc: 'Pelanggan bisa checkout tanpa membuat akun', on: true },
];

const payments = [
  { mono: 'VA', bg: 'linear-gradient(135deg,#2F6BEB,#0EA5E9)', name: 'Virtual Account Bank', fee: 'Rp 4.000', hint: 'BCA, Mandiri, BNI, BRI', on: true },
  { mono: 'QR', bg: 'linear-gradient(135deg,#10B981,#0EA5E9)', name: 'QRIS', fee: '0,7%', hint: 'Semua e-wallet & bank', on: true },
  { mono: 'GP', bg: 'linear-gradient(135deg,#00AA13,#0EA5E9)', name: 'GoPay', fee: '1,5%', hint: 'Instan', on: true },
  { mono: 'SP', bg: 'linear-gradient(135deg,#7C3AED,#2F6BEB)', name: 'ShopeePay', fee: '1,5%', hint: 'Instan', on: false },
  { mono: 'CC', bg: 'linear-gradient(135deg,#334155,#0F1B2D)', name: 'Kartu Kredit/Debit', fee: '2,9%', hint: 'Visa, Mastercard', on: true },
  { mono: 'CO', bg: 'linear-gradient(135deg,#F59E0B,#DC2626)', name: 'COD', fee: 'Rp 5.000', hint: 'Bayar di tempat', on: false },
];

export default function Settings() {
  const [active, setActive] = useState('profile');
  const [prefs, setPrefs] = useState(initialPrefs);
  const [pays, setPays] = useState(payments);

  return (
    <main style={{ padding: '24px 28px 40px', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 20 }}>
      <aside>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--subtle)', fontWeight: 700, textTransform: 'uppercase', padding: '6px 10px 10px' }}>Pengaturan</div>
        {settingsNav.map(s => {
          const isActive = active === s.key;
          return (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 9, border: 0, background: isActive ? 'var(--accent-soft)' : 'transparent', color: isActive ? 'var(--accent)' : 'var(--ink-2)', fontWeight: isActive ? 700 : 600, fontSize: 12.5, cursor: 'pointer', textAlign: 'left', marginBottom: 2 }}
            >
              <span style={{ display: 'inline-flex', width: 16, height: 16, color: isActive ? 'var(--accent)' : 'var(--muted)' }}>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </aside>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Store profile */}
        <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Profil Toko</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Informasi umum yang tampil di storefront & invoice</div>
            </div>
            <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Simpan</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 6 }}>Nama Toko</label>
              <input defaultValue="KTC Racing" style={{ width: '100%', height: 36, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: 'inherit', fontSize: 13, outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 6 }}>Domain</label>
              <input defaultValue="ktc-racing.zulfafalah.my.id" style={{ width: '100%', height: 36, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 6 }}>Email Kontak</label>
              <input defaultValue="halo@ktc-racing.id" style={{ width: '100%', height: 36, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: 'inherit', fontSize: 13, outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 6 }}>WhatsApp CS</label>
              <input defaultValue="+62 812-3456-7890" style={{ width: '100%', height: 36, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, outline: 'none' }} />
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 600, marginBottom: 6 }}>Alamat Gudang Utama</label>
              <input defaultValue="Jl. Raya Pantura KM 22, Karawang Timur, Jawa Barat 41371" style={{ width: '100%', height: 36, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface-2)', padding: '0 12px', fontSize: 13, outline: 'none' }} />
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Preferensi Sistem</div>
          {prefs.map((p, i) => (
            <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < prefs.length - 1 ? '1px dashed var(--divider)' : undefined }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{p.desc}</div>
              </div>
              <Toggle on={p.on} onClick={() => setPrefs(prev => prev.map((x, xi) => xi === i ? { ...x, on: !x.on } : x))} />
            </div>
          ))}
        </section>

        {/* Payment methods */}
        <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px', boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Metode Pembayaran</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Aktifkan channel pembayaran yang tersedia di checkout</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
            {pays.map((p, i) => (
              <div key={p.mono} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', border: `1px solid ${p.on ? 'var(--accent)' : 'var(--border)'}`, background: p.on ? 'var(--accent-soft)' : 'transparent', borderRadius: 10 }}>
                <div style={{ width: 38, height: 32, borderRadius: 6, background: p.bg, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, letterSpacing: '-0.02em' }}>{p.mono}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Fee {p.fee} · {p.hint}</div>
                </div>
                <Toggle on={p.on} onClick={() => setPays(prev => prev.map((x, xi) => xi === i ? { ...x, on: !x.on } : x))} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
