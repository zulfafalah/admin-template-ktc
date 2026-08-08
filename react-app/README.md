# Admin Dashboard Sparepart Motor — Vite + React + TypeScript

Konversi lengkap dari proyek `AdminDashboard.dc.html` ke stack modern:
**Vite 5 · React 18 · TypeScript 5 · React Router 6**.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve dist/
```

## Struktur folder

```
src/
├── App.tsx                  # Router + shell layout
├── main.tsx                 # entry point
├── vite-env.d.ts
├── types.ts                 # tipe TypeScript utama
├── styles/
│   └── theme.css             # CSS tokens (light + dark) + reset
├── state/
│   └── theme.tsx              # ThemeProvider (context + localStorage)
├── data/
│   ├── nav.tsx                # daftar menu sidebar
│   ├── notifications.tsx      # data notifikasi
│   └── stubModules.ts         # config per modul untuk halaman generik
├── components/
│   ├── icons.tsx
│   ├── Sidebar.tsx
│   ├── TopBar.tsx
│   ├── NotificationsDropdown.tsx
│   └── stub/                  # StubList / StubCreate / StubDetail (dipakai 8 modul)
└── pages/                      # satu komponen per halaman desain
```

Semua modul di sidebar sudah memiliki halaman nyata — lihat `reference/AdminDashboard.dc.html`
untuk source desain asli yang menjadi acuan port ini.
