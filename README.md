# Landing Page UKM PCC — Politeknik Negeri Semarang

Landing page satu halaman untuk **UKM Polytechnic Computer Club (PCC)**, Politeknik Negeri Semarang, dibangun dengan **React**, **Vite**, **Tailwind CSS v4**, dan **Motion**.

## Prasyarat
- Node.js v18 atau lebih baru
- npm

## Menjalankan Proyek Secara Lokal

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev
```

Buka URL lokal yang ditampilkan Vite di terminal.

## Build & Pratinjau Produksi

```bash
# Build ke folder dist/
npm run build

# Uji hasil build secara lokal
npm run preview
```

## Deploy ke Vercel
1. Push repositori ke GitHub/GitLab/Bitbucket.
2. Impor repositori di [Vercel](https://vercel.com/).
3. Vercel otomatis mendeteksi **Vite** dengan pengaturan bawaan:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy**.

> **Catatan:** Untuk pratinjau tautan media sosial (Open Graph) yang optimal, tambahkan URL domain produksi Anda pada tag `og:image` / `og:url` di `index.html` setelah domain aktif.

## Struktur Folder
```
assets/img/         # Logo, foto pengurus (anggota/), dan dokumentasi (doc/)
public/             # Favicon dan gambar Open Graph
src/
  components/       # Navbar, Hero, Tentang, Struktur, Kegiatan, Galeri, Footer
    ui/             # BentoGrid, Tile, SectionHeader, Reveal, Decorations
  data/             # Data pengurus, kegiatan, galeri, dan Tentang PCC
  lib/assets.js     # Loader aset lokal case-sensitive
```

## Catatan Konten
Penjelasan tiap nilai **7-Layers PCC** pada `src/data/tentang.js` masih ditandai `[ISI]` dan dapat dilengkapi langsung di file tersebut.
