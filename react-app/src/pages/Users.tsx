import { IcShield, IcUsers, IcBox, IcTag, IcMoreV } from '../components/icons';

function Toggle({ on }: { on: boolean }) {
  return (
    <div style={{ width: 34, height: 20, borderRadius: 12, background: on ? 'var(--accent)' : 'var(--border-strong)', position: 'relative', cursor: 'pointer', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(15,27,45,.2)' }} />
    </div>
  );
}

const roles = [
  { key: 'super', icon: <IcShield width={16} height={16} />, bg: 'var(--danger-soft)', color: 'var(--danger)', name: 'Super Admin', desc: 'Akses penuh ke semua modul', users: 2, active: true },
  { key: 'manager', icon: <IcUsers width={16} height={16} />, bg: 'var(--accent-soft)', color: 'var(--accent)', name: 'Manager', desc: 'Kelola produk, pesanan & laporan', users: 3, active: false },
  { key: 'warehouse', icon: <IcBox width={16} height={16} />, bg: 'var(--warn-soft)', color: 'var(--warn)', name: 'Staff Gudang', desc: 'Kelola stok & mutasi barang', users: 6, active: true },
  { key: 'cs', icon: <IcTag width={16} height={16} />, bg: 'var(--ok-soft)', color: 'var(--ok)', name: 'Customer Service', desc: 'Kelola pesanan & chat pelanggan', users: 3, active: false },
];

const permissions = [
  { name: 'Lihat Produk', desc: 'Melihat daftar & detail produk', on: true },
  { name: 'Edit Stok', desc: 'Adjust stok & catat mutasi', on: true },
  { name: 'Kelola Pesanan', desc: 'Ubah status & proses pesanan', on: false },
  { name: 'Lihat Laporan', desc: 'Akses halaman laporan & analytics', on: false },
  { name: 'Kelola User', desc: 'Tambah / hapus akun staf', on: false },
];

const users = [
  { initials: 'RH', avatar: 'linear-gradient(135deg,#F59E0B,#E11D48)', name: 'Rizal Hakim', email: 'rizal@ktc-racing.id', role: 'Super Admin', roleBg: 'var(--danger-soft)', roleColor: 'var(--danger)', last: 'Sekarang', status: 'Online', statusColor: 'var(--ok)' },
  { initials: 'SA', avatar: 'linear-gradient(135deg,#2F6BEB,#0EA5E9)', name: 'Sinta Amara', email: 'sinta@ktc-racing.id', role: 'Manager', roleBg: 'var(--accent-soft)', roleColor: 'var(--accent)', last: '12 mnt lalu', status: 'Online', statusColor: 'var(--ok)' },
  { initials: 'BW', avatar: 'linear-gradient(135deg,#10B981,#0EA5E9)', name: 'Budi Wijaya', email: 'budi@ktc-racing.id', role: 'Staff Gudang', roleBg: 'var(--warn-soft)', roleColor: 'var(--warn)', last: '1 jam lalu', status: 'Offline', statusColor: 'var(--muted)' },
  { initials: 'DN', avatar: 'linear-gradient(135deg,#7C3AED,#2F6BEB)', name: 'Dian Novita', email: 'dian@ktc-racing.id', role: 'Customer Service', roleBg: 'var(--ok-soft)', roleColor: 'var(--ok)', last: '5 mnt lalu', status: 'Online', statusColor: 'var(--ok)' },
  { initials: 'AF', avatar: 'linear-gradient(135deg,#DC2626,#F59E0B)', name: 'Andika Fauzi', email: 'andika@ktc-racing.id', role: 'Staff Gudang', roleBg: 'var(--warn-soft)', roleColor: 'var(--warn)', last: '3 jam lalu', status: 'Offline', statusColor: 'var(--muted)' },
  { initials: 'RP', avatar: 'linear-gradient(135deg,#334155,#0F1B2D)', name: 'Rina Puspita', email: 'rina@ktc-racing.id', role: 'Manager', roleBg: 'var(--accent-soft)', roleColor: 'var(--accent)', last: '1 hari lalu', status: 'Offline', statusColor: 'var(--muted)' },
  { initials: 'TW', avatar: 'linear-gradient(135deg,#0EA5E9,#2F6BEB)', name: 'Teguh Wicaksono', email: 'teguh@ktc-racing.id', role: 'Staff Gudang', roleBg: 'var(--warn-soft)', roleColor: 'var(--warn)', last: '2 hari lalu', status: 'Offline', statusColor: 'var(--muted)' },
];

export default function Users() {
  return (
    <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 16 }}>
        {/* Roles panel */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>Peran / Role</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{roles.length} role · atur permission per role</div>
            </div>
            <button style={{ height: 30, padding: '0 10px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>+ Role</button>
          </div>
          <div style={{ padding: 10 }}>
            {roles.map(r => (
              <div key={r.key} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 10px', borderRadius: 9, background: r.active ? 'var(--accent-soft)' : 'transparent', cursor: 'pointer' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: r.bg, color: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{r.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>{r.desc}</div>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>{r.users}</div>
              </div>
            ))}
          </div>

          <div style={{ padding: '16px 20px', borderTop: '1px solid var(--divider)' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 10 }}>PERMISSION UNTUK &quot;STAFF GUDANG&quot;</div>
            {permissions.map(p => (
              <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px dashed var(--divider)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 12.5 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{p.desc}</div>
                </div>
                <Toggle on={p.on} />
              </div>
            ))}
          </div>
        </div>

        {/* Users */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, boxShadow: 'var(--shadow-xs)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--divider)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>User Admin</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{users.length} user · 4 aktif dalam 24 jam</div>
            </div>
            <button style={{ height: 32, padding: '0 12px', borderRadius: 8, border: '1px solid var(--accent)', background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>+ Undang User</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)' }}>
                <th style={{ textAlign: 'left', padding: '9px 20px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>User</th>
                <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Role</th>
                <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Aktif Terakhir</th>
                <th style={{ textAlign: 'left', padding: '9px 12px', fontSize: 11, letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '9px 20px' }} />
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.email} style={{ borderTop: '1px solid var(--divider)' }}>
                  <td style={{ padding: '10px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: u.avatar, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 11.5 }}>{u.initials}</div>
                      <div>
                        <div style={{ fontWeight: 700 }}>{u.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ display: 'inline-flex', padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: u.roleBg, color: u.roleColor }}>{u.role}</span>
                  </td>
                  <td style={{ padding: '10px 12px', color: 'var(--muted)' }}>{u.last}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 700, color: u.statusColor }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', animation: u.status === 'Online' ? 'pulseDot 1.6s infinite' : undefined }} />{u.status}
                    </span>
                  </td>
                  <td style={{ padding: '10px 20px', textAlign: 'right' }}>
                    <button style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}><IcMoreV width={12} height={12} style={{ display: 'block', margin: 'auto' }} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
